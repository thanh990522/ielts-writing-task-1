import { validateSchedule, type Meeting } from './schedule.ts'
import { answerKey, integratedTopics, lessons } from './catalog.ts'
import { indices, paths, homeworkTabs, homeworkLink } from './path.ts'
import type { Learning } from './progress.ts'

export interface Assignment {
  id: string
  title: string
  lesson: string
  tab: number
  instructions: string
  due: string
  active: boolean
}
export interface Classroom {
  version: 1
  closed: string[]
  homework: Assignment[]
  schedule?: Meeting[]
}

const ids = new Set(lessons.map((l) => l.id))
function dateOK(s: string) {
  if (s === '') return true
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false
  const date = new Date(s)
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === s
}
export function validate(input: unknown): Classroom {
  const value = input as Classroom
  if (
    !value ||
    value.version !== 1 ||
    !Array.isArray(value.closed) ||
    !Array.isArray(value.homework) ||
    !value.closed.every((id) => ids.has(id)) ||
    new Set(value.closed).size !== value.closed.length ||
    new Set(value.homework.map((h) => h?.id)).size !== value.homework.length ||
    value.homework.length > 250
  )
    throw new Error('Cấu hình lớp không hợp lệ.')
  const homework = value.homework.map((original) => {
    const topic = integratedTopics.get(original?.lesson)
    const h =
      topic && original.tab === 1
        ? { ...original, lesson: topic.lessonId, tab: topic.tab + 1 }
        : original
    if (
      !h ||
      typeof h.id !== 'string' ||
      !/^[-a-zA-Z0-9_]{1,70}$/.test(h.id) ||
      !ids.has(h.lesson) ||
      !Number.isInteger(h.tab) ||
      !paths[h.lesson][h.tab]?.range ||
      typeof h.title !== 'string' ||
      !h.title.trim() ||
      h.title.length > 120 ||
      typeof h.instructions !== 'string' ||
      h.instructions.length > 1200 ||
      typeof h.active !== 'boolean' ||
      typeof h.due !== 'string' ||
      !dateOK(h.due)
    )
      throw new Error('Kiểm tra tiêu đề, hạn nộp và phần luyện tập.')
    const { id, lesson, tab, title, instructions, due, active } = h
    return { id, lesson, tab, title: title.trim(), instructions: instructions.trim(), due, active }
  })
  return {
    version: 1,
    closed: value.closed,
    homework,
    ...(value.schedule !== undefined ? { schedule: validateSchedule(value.schedule, dateOK) } : {}),
  }
}
export function setOpen(c: Classroom, targets: string[], open: boolean): Classroom {
  const locked = new Set(c.closed)
  for (const id of targets)
    if (ids.has(id)) {
      if (open) locked.delete(id)
      else locked.add(id)
    }
  return { ...c, closed: Array.from(locked) }
}
export function assigned(c: Classroom) {
  return c.homework.filter((h) => h.active && !c.closed.includes(h.lesson))
}
export function statsFor(h: Assignment, p: Learning) {
  const list = indices(paths[h.lesson][h.tab].range!)
  const done = list.filter((i) => p.answers[answerKey(h.lesson, i)]?.submitted).length
  const left = list.find((i) => !p.answers[answerKey(h.lesson, i)]?.submitted)
  const late = h.due !== '' && Date.now() >= Date.parse(h.due + 'T00:00:00+07:00') + 86400000
  return {
    done,
    total: list.length,
    late,
    complete: done === list.length,
    question: left ?? list[0],
  }
}
export const formatDue = (date: string) =>
  date ? date.split('-').reverse().join('/') : 'Không thời hạn'
export const assignmentLink = (h: Assignment, q: number) => homeworkLink(h.lesson, q, h.id)

// These sets are part of the course, independent of dated assignments published by a teacher.
export function lessonHomework(school: Pick<Classroom, 'closed'>) {
  return lessons
    .filter((l) => !school.closed.includes(l.id))
    .map((l) => {
      const tab = paths[l.id].findIndex((b) => b.workshop === 'homework')
      const h: Assignment = {
        id: 'lesson-' + l.id,
        lesson: l.id,
        tab,
        title: l.workshop.title,
        instructions: '',
        active: true,
        due: '',
      }
      return { l, h }
    })
}

export function homeSets(school: Pick<Classroom, 'closed'>) {
  return lessonHomework(school).flatMap(({ l, h }) => [
    { l, h },
    ...homeworkTabs(l.id)
      .filter((tab) => tab !== h.tab)
      .map((tab) => ({
        l,
        h: {
          ...h,
          tab,
          id: h.id + '-' + tab,
          title: paths[l.id][tab].title.replace(/^Bài tập về nhà · /, 'Đề luyện · '),
        },
      })),
  ])
}
export function resolveHomework(school: Classroom, lesson: string, q: number, teacherId?: string) {
  const list = teacherId
    ? assigned(school).filter((h) => h.id === teacherId)
    : homeSets(school).map((s) => s.h)
  return list.find((h) => h.lesson === lesson && indices(paths[lesson][h.tab].range!).includes(q))
}
