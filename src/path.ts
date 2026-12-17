import { answerKey, chapters, integratedTopics, readingKey, type CourseLesson } from './course.ts'
import { lessons } from './catalog.ts'
import { guideFor } from './book/guides.ts'
import type { Block } from './book/blocks.ts'
import { blocksFor, questionFigure, needsAnalysis } from './book/program.ts'
import type { Learning } from './progress.ts'

export const paths = Object.fromEntries(lessons.map((l) => [l.id, blocksFor(l)]))
// Keep tab indices in URLs and classroom.json stable while changing the teaching order.
export function tabOrder(id: string) {
  const blocks = paths[id]
  const order = blocks.map((_, i) => i)
  const before = blocks.at(-1)?.grammarBefore
  if (before !== undefined) order.splice(before, 0, order.pop()!)
  return order
}
export function indices(range: [number, number]) {
  return Array.from({ length: range[1] - range[0] + 1 }, (_, n) => range[0] - 1 + n)
}
export function tabFor(lesson: CourseLesson, question: number) {
  return paths[lesson.id].findIndex(
    ({ range }) => range && range[0] <= question + 1 && range[1] >= question + 1,
  )
}
export function tabLink(id: string, tab: number, question?: number) {
  return question === undefined
    ? '#hoc/' + id + '/' + (tab + 1)
    : '#tap/' + id + '/' + (question + 1)
}

// Storage indices also identify old links, assessments and submitted answers.
// Class slides and the Homework directory are independent views over those keys.
export function isHomework(block: Block) {
  return (
    block.workshop === 'homework' || (!!block.range && block.title.startsWith('Bài tập về nhà'))
  )
}

export function homeworkTabs(id: string) {
  return paths[id].flatMap((b, i) => (isHomework(b) ? [i] : []))
}

export type Slide = { tab: number; guide?: number; drill?: number }
function makeSlides(l: CourseLesson): Slide[] {
  const { id } = l
  const blocks = paths[id]
  const order = tabOrder(id).filter((i) => !isHomework(blocks[i]))
  // Each essay lesson pairs its opening/check and its technique/application.
  // The grammar drill bridges the two, regardless of where the older tab was stored.
  if (l.essayGuides) {
    const rule = order.find((i) => blocks[i].grammarBefore !== undefined)
    return [
      { tab: 0, guide: 0, drill: 1 },
      ...(rule === undefined ? [] : [{ tab: rule, drill: rule }]),
      { tab: 2, guide: 2, drill: order.find((i) => blocks[i].workshop === 'practice') },
    ]
  }
  const slides: Slide[] = []
  for (const tab of order) {
    const b = blocks[tab]
    if (!b.range) {
      slides.push({ tab, guide: tab })
      continue
    }
    // Combine a worked explanation and its short exercise only when they share the visual.
    const prev = blocks[tab - 1]
    const guideAt = slides.findIndex((s) => s.guide === tab - 1 && s.drill === undefined)
    const [first, last] = b.range
    const guide = guideAt >= 0 ? guideFor(l, tab - 1) : undefined
    const chart = questionFigure(l, b, first - 1)
    const sameChart =
      (b.chart && prev?.chart === b.chart) ||
      (guide?.charts?.length === 1 && guide.charts[0] === (chart.reference ?? chart.figure))
    const closePair = ['2-1/1', '7-2/1', '8-3/4', '8-1/2'].includes(id + '/' + tab)
    if (
      guideAt >= 0 &&
      !b.workshop &&
      b.grammarBefore === undefined &&
      last - first <= 1 &&
      (sameChart || closePair) &&
      !l.tasks.slice(first - 1, last).some((t) => t.report || t.paragraph) &&
      batchesFor(l, tab).length === 1
    ) {
      // Preserve the opening slide. Never move the first explanation after grammar.
      if (guideAt > 0 || slides.length === 1) {
        const [s] = slides.splice(guideAt, 1)
        slides.push({ ...s, drill: tab })
        continue
      }
    }
    slides.push({ tab, drill: tab })
  }
  return slides
}

// Show related prompts together. A change of source figure, a full writing
// task or a separate analysis sheet always starts another screen.
export function batchesFor(l: CourseLesson, tab: number) {
  const b = paths[l.id][tab]
  if (!b.range) return []
  const runs: { key: string; items: number[]; limit: number }[] = []
  for (const i of indices(b.range)) {
    const t = l.tasks[i]
    const picture = questionFigure(l, b, i)
    const key = JSON.stringify([picture.reference ?? picture.figure, t.chart ?? b.chart])
    const limit =
      t.report || t.paragraph || needsAnalysis(l.id, i) ? 1 : t.short && !t.grammar ? 4 : 2
    const tail = runs.at(-1)
    if (!tail || tail.key !== key || tail.limit !== limit || limit === 1)
      runs.push({ key, items: [i], limit })
    else tail.items.push(i)
  }
  return runs.flatMap(({ items, limit }) => {
    const count = Math.ceil(items.length / limit)
    return Array.from({ length: count }, (_, i) =>
      items.slice(
        Math.ceil((i * items.length) / count),
        Math.ceil(((i + 1) * items.length) / count),
      ),
    )
  })
}
export const classSlides = Object.fromEntries(lessons.map((l) => [l.id, makeSlides(l)]))
export function slideTabs(s: Slide) {
  return [s.guide, s.drill].filter((t): t is number => t !== undefined)
}
export function classTabs(id: string) {
  return classSlides[id].flatMap(slideTabs)
}
export function classQuestionCount(l: CourseLesson) {
  return classTabs(l.id).reduce((n, i) => {
    const r = paths[l.id][i].range
    return n + (r ? r[1] - r[0] + 1 : 0)
  }, 0)
}
export function firstPractice(l: CourseLesson, p: Learning) {
  const index = p.question?.[l.id]
  if (index !== undefined && l.tasks[index] && !isHomework(paths[l.id][tabFor(l, index)]))
    return index
  const tab = classTabs(l.id).find((i) => paths[l.id][i].range)!
  return paths[l.id][tab].range![0] - 1
}

export function homeworkLink(id: string, q: number, assignment?: string) {
  return '#homework/' + id + '/' + (q + 1) + (assignment ? '/hw/' + assignment : '')
}

export function currentStep(
  l: CourseLesson,
  route: string,
  option: string | undefined,
  p: Learning,
) {
  const tabList = paths[l.id]
  const n = Number(option) - 1
  if (route === 'tap') {
    const q = Number.isInteger(n) && l.tasks[n] ? n : firstPractice(l, p)
    const index = l.tasks[q] ? q : 0
    return { tab: tabFor(l, index), q: index }
  }
  const tab = Number.isInteger(n) && tabList[n] ? n : 0
  const r = tabList[tab].range
  return { tab, q: r ? r[0] - 1 : undefined }
}

export function completed(l: CourseLesson, index: number, p: Learning) {
  const { range } = paths[l.id][index]
  if (range) return indices(range).every((i) => !!p.answers[answerKey(l.id, i)]?.submitted)
  const key = readingKey(l.id, index)
  return !!p.read?.includes(key) || p.done.includes(key.slice(0, key.lastIndexOf('-')))
}
export function lessonMeter(l: CourseLesson, p: Learning) {
  let total = 0,
    done = 0
  classTabs(l.id).forEach((index) => {
    const { range } = paths[l.id][index]
    if (range) {
      for (const i of indices(range)) {
        total++
        if (p.answers[answerKey(l.id, i)]?.submitted) done++
      }
    } else {
      total++
      if (completed(l, index, p)) done++
    }
  })
  return { done, total, percent: Math.floor((100 * done) / total) }
}
export function progressOf(group: CourseLesson[], p: Learning) {
  const counts = group.map((l) => lessonMeter(l, p))
  const done = counts.reduce((n, c) => n + c.done, 0),
    total = counts.reduce((n, c) => n + c.total, 0)
  return total ? Math.floor((1000 * done) / total) / 10 : 0
}
export function nextLessonIn(group: CourseLesson[], p: Learning) {
  return (
    group.find((l) => l.id === p.last && !p.done.includes(l.id)) ??
    group.find((l) => !p.done.includes(l.id))
  )
}
export function resumeLink(l: CourseLesson, p: Learning) {
  const last = p.cursor?.[l.id]
  if (
    !p.done.includes(l.id) &&
    last &&
    last.startsWith('#') &&
    /^#(hoc|tap)\/\d+-\d+\/\d+$/.test(last) &&
    last.split('/')[1] === l.id &&
    canonicalLink(last) === last
  )
    return last
  return '#hoc/' + l.id
}
// Keep links from the previous edition usable, including already assigned homework.
export function canonicalLink(hash: string) {
  const [route, id, option, ...suffix] = hash.split('/')
  if (
    (route === '#tap' || route === '#hoc') &&
    paths[id] &&
    Number.isInteger(Number(option)) &&
    Number(option) > 0
  ) {
    const question = Number(option) - 1
    const b =
      route === '#tap'
        ? paths[id].find((b) => b.range && b.range[0] <= question + 1 && question + 1 <= b.range[1])
        : paths[id][question]
    if (b?.range && (isHomework(b) || suffix[0] === 'hw')) {
      if (suffix[0] === 'hw' && !suffix[1]) return '#homework'
      return homeworkLink(
        id,
        route === '#tap' ? question : b.range[0] - 1,
        suffix[0] === 'hw' ? suffix[1] : undefined,
      )
    }
  }
  const t = integratedTopics.get(id)
  if (route === '#chuong' && +id > chapters.length) {
    const first = integratedTopics.get(id + '-1')
    if (first) return tabLink(first.lessonId, first.tab)
  }
  if (!t || (route !== '#hoc' && route !== '#tap')) return hash
  if (option === 'ghi-chu') return '#hoc/' + t.lessonId + '/ghi-chu'
  const number = Number(option)
  const target =
    route === '#tap'
      ? t.offset + (Number.isInteger(number) && number > 0 && number <= t.tasks.length ? number : 1)
      : t.tab + (number === 2 ? 2 : 1)
  return canonicalLink([route, t.lessonId, target, ...suffix].join('/'))
}

export function restoreLearning(p: Learning) {
  // Rebuild read markers only for the theory that belonged to the completed lesson at the time.
  const read = new Set(p.read)
  for (const id of p.done) {
    if (integratedTopics.has(id)) read.add(id + '-0')
    else
      paths[id]?.forEach((b, i) => {
        if (!b.range && !b.chart) read.add(id + '-' + i)
      })
  }
  const data = { ...p, read: [...read], done: [] as string[] }
  const last = p.last && integratedTopics.get(p.last)
  if (last) {
    data.last = last.lessonId
    const q = p.question?.[last.sourceId]
    if (q !== undefined) data.question = { ...p.question, [last.lessonId]: last.offset + q }
    data.cursor = {
      ...p.cursor,
      [last.lessonId]: canonicalLink(p.cursor?.[last.sourceId] ?? '#hoc/' + last.sourceId),
    }
  }
  if (p.notes) {
    const notes = { ...p.notes }
    for (const t of integratedTopics.values()) {
      if (!notes[t.sourceId]) continue
      notes[t.lessonId] = [notes[t.lessonId], t.title + '\n' + notes[t.sourceId]]
        .filter(Boolean)
        .join('\n\n')
      delete notes[t.sourceId]
    }
    data.notes = notes
  }
  if (p.saved?.some((n) => n >= chapters.length)) {
    const saved = new Set(p.saved.filter((n) => n < chapters.length || n >= 20))
    for (const t of integratedTopics.values()) {
      if (p.saved.includes(Number(t.sourceId.split('-')[0]) - 1))
        saved.add(Number(t.lessonId.split('-')[0]) - 1)
    }
    data.saved = [...saved]
  }
  return reconcile(data)
}
export function reconcile(p: Learning) {
  const done = lessons
    .filter((l) => classTabs(l.id).every((index) => completed(l, index, p)))
    .map((l) => l.id)
  return { ...p, done }
}
