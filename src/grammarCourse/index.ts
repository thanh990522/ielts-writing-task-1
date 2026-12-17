import { applications } from './application.ts'
import { syllabus } from './units.ts'
import { exams } from './exams.ts'
import { normalize, status, url, type CourseLog } from './model.ts'

export const label = (id: number) => 'Lesson ' + String(id).padStart(2, '0')
export function course(log?: CourseLog) {
  const list = syllabus.map((unit) => {
    const exam = exams[unit.id]
    const application = applications[unit.id]
    const state = status(unit, exam, application.questions.length, log?.units?.[unit.id])
    const applied = state.coreDone === state.counts[1] - application.questions.length
    return {
      ...unit,
      application,
      exam,
      state,
      href: url(unit.id, Math.max(0, state.next), applied),
    }
  })
  const complete = list.filter((l) => l.state.pc === 100).length
  const active =
    list.find((l) => log?.last === l.id && l.state.next >= 0) ??
    list.find((l) => l.state.started && l.state.next >= 0)
  const pc = Math.floor(list.reduce((sum, l) => sum + l.state.pc, 0) / list.length)
  return { list, complete, active, pc }
}

export function matching(query: string) {
  const term = normalize(query)
  const number = /^(?:(?:grammar|ngu phap) )?(?:(?:lesson|unit|bai) *)?0?(\d{1,2})$/.exec(term)
  return syllabus.filter((l) =>
    number
      ? l.id === Number(number[1])
      : normalize(
          [
            'grammar for ielts',
            'collins',
            'ngữ pháp',
            label(l.id),
            l.title,
            l.focus,
            l.topic,
            exams[l.id].skill,
            exams[l.id].format,
            ...l.rules.flat(),
          ].join(' '),
        ).includes(term),
  )
}

export const validGrammarId = (id?: string) => syllabus.some((l) => String(l.id) === id)
