import { lessons, type CourseLesson } from './course.ts'
import { blocksFor } from './book/program.ts'
import type { Learning } from './progress.ts'

export const paths = Object.fromEntries(lessons.map((l) => [l.id, blocksFor(l)]))
export function indices(range: [number, number]) {
  return Array.from({ length: range[1] - range[0] + 1 }, (_, n) => range[0] - 1 + n)
}
export function tabFor(lesson: CourseLesson, question: number) {
  return paths[lesson.id].findIndex(
    ({ range }) => range && range[0] <= question + 1 && range[1] >= question + 1,
  )
}
export function tabLink(id: string, tab: number, question?: number) {
  return question === undefined ? '#hoc/' + id + '/' + (tab + 1) : '#tap/' + id + '/' + (question + 1)
}

export function currentStep(l: CourseLesson, route: string, option: string | undefined, p: Learning) {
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
  if (range) return indices(range).every((i) => !!p.answers[l.id + '-' + i]?.submitted)
  return p.read?.includes(l.id + '-' + index) || p.done.includes(l.id)
}
export function lessonMeter(l: CourseLesson, p: Learning) {
  let total = 0,
    done = 0
  paths[l.id].forEach(({ range }, index) => {
    if (range) {
      for (const i of indices(range)) {
        total++
        if (p.answers[l.id + '-' + i]?.submitted) done++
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
export function restoreLearning(p: Learning) {
  // Earlier versions stored completed lessons without individual theory steps.
  const read = new Set(p.read)
  for (const id of p.done) {
    paths[id]?.forEach((b, i) => {
      if (!b.range) read.add(id + '-' + i)
    })
  }
  return reconcile({ ...p, read: [...read] })
}
export function reconcile(p: Learning) {
  const done = lessons
    .filter((l) => paths[l.id].every((_, index) => completed(l, index, p)))
    .map((l) => l.id)
  return { ...p, done }
}
