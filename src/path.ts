import { answerKey, chapters, integratedTopics, readingKey, type CourseLesson } from './course.ts'
import { lessons } from './catalog.ts'
import { blocksFor } from './book/program.ts'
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

export function currentStep(
  l: CourseLesson,
  route: string,
  option: string | undefined,
  p: Learning,
) {
  const tabList = paths[l.id]
  const n = Number(option) - 1
  if (route === 'tap') {
    const q = Number.isInteger(n) && l.tasks[n] ? n : (p.question?.[l.id] ?? 0)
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
  paths[l.id].forEach(({ range }, index) => {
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
    last.split('/')[1] === l.id
  )
    return last
  return '#hoc/' + l.id
}
// Keep links from the previous edition usable, including already assigned homework.
export function canonicalLink(hash: string) {
  const [route, id, option, ...suffix] = hash.split('/')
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
  return [route, t.lessonId, target, ...suffix].join('/')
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
    .filter((l) => paths[l.id].every((_, index) => completed(l, index, p)))
    .map((l) => l.id)
  return { ...p, done }
}
