import type { Grammar } from './grammar/schema.ts'
// Data-only template for the next skills. Leave a collection empty until its first unit is ready.
export type SkillId = 'reading' | 'listening' | 'speaking'
export type Material =
  | { kind: 'passage'; text: string }
  | { kind: 'recording'; src: string; transcript: string }
  | { kind: 'cue'; text: string; points: string[] }

type Questions = { prompt: string; answer: string; why: string }[]
export type HomeActivity = { title: string; material: Material; questions: Questions }
export type Activity = {
  id: string
  title: string
  material: Material
  questions: Questions
} & (
  | {
      mode: 'lesson'
      rule: string
      explanation: string
      grammar?: Grammar
      homework?: HomeActivity
    }
  | { mode: 'exam'; minutes: number }
  | { mode: 'homework' }
)

export type SkillBank = {
  id: SkillId
  title: string
  activities: Exclude<Activity, { mode: 'homework' }>[]
}
export const skillBank: SkillBank[] = [
  { id: 'reading', title: 'Reading', activities: [] },
  { id: 'listening', title: 'Listening', activities: [] },
  { id: 'speaking', title: 'Speaking', activities: [] },
]
export type SkillDraft = { answers: string[]; deadline?: number; submitted?: boolean }
export const activityKey = (bank: SkillBank, a: Activity) =>
  (a.mode === 'homework' ? 'homework/' : '') + bank.id + '/' + a.id
export const activityLink = (bank: SkillBank, a?: Activity) =>
  a?.mode === 'homework'
    ? '#' + activityKey(bank, a)
    : '#ky-nang/' + (a ? activityKey(bank, a) : bank.id)
export function skillHomework(banks = skillBank) {
  return banks.flatMap((bank) =>
    bank.activities
      .filter((a) => a.mode === 'lesson')
      .flatMap((a, i) => {
        if (!a.homework?.questions.length) return []
        const activity: Activity = { ...a.homework, id: a.id, mode: 'homework' }
        return [
          {
            activity,
            bank,
            link: activityLink(bank, activity),
            label: bank.title + ' · Lesson ' + String(i + 1).padStart(2, '0') + ' · ' + a.title,
          },
        ]
      }),
  )
}

export function activityQuestions(a: Activity) {
  return a.mode === 'lesson' && a.grammar ? [...a.grammar.questions, ...a.questions] : a.questions
}
export function begin(a: Activity, now: number): SkillDraft {
  return {
    answers: activityQuestions(a).map(() => ''),
    deadline: a.mode === 'exam' ? now + 60000 * a.minutes : undefined,
  }
}
export function isComplete(record: SkillDraft, now: number) {
  return !!record.submitted || (record.deadline !== undefined && record.deadline <= now)
}
