import type { Grammar } from './grammar/schema.ts'
// Data-only template for the next skills. Leave a collection empty until its first unit is ready.
export type SkillId = 'reading' | 'listening' | 'speaking'
export type Material =
  | { kind: 'passage'; text: string }
  | { kind: 'recording'; src: string; transcript: string }
  | { kind: 'cue'; text: string; points: string[] }

export type Activity = {
  id: string
  title: string
  material: Material
  questions: { prompt: string; answer: string; why: string }[]
} & (
  | { mode: 'lesson'; rule: string; explanation: string; grammar?: Grammar }
  | { mode: 'exam'; minutes: number }
)

export type SkillBank = { id: SkillId; title: string; activities: Activity[] }
export const skillBank: SkillBank[] = [
  { id: 'reading', title: 'Reading', activities: [] },
  { id: 'listening', title: 'Listening', activities: [] },
  { id: 'speaking', title: 'Speaking', activities: [] },
]
export type SkillDraft = { answers: string[]; deadline?: number; submitted?: boolean }
export const activityKey = (bank: SkillBank, a: Activity) => bank.id + '/' + a.id
export const activityLink = (bank: SkillBank, a?: Activity) =>
  '#ky-nang/' + (a ? activityKey(bank, a) : bank.id)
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
