export type Rule = [title: string, form: string, note: string, example: string, advanced?: boolean]
export type Question = {
  prompt: string
  answers: string[]
  why: string
  choices?: string[]
}
export function gap(sentence: string, why: string, choices?: string): Question {
  const [before, answer, after] = sentence.split(/[{}]/)
  return {
    prompt: before + '___' + after,
    answers: answer.split('|'),
    why,
    choices: choices?.split('/'),
  }
}
export type Lesson = {
  id: number
  topic: string
  focus: string
  title: string
  rules: Rule[]
  tip: string
  drills: { title: string; questions: Question[] }[]
}
export type Exam = {
  format: string
  instruction: string
  text: string
} & (
  | { skill: 'Listening' | 'Reading'; questions: Question[]; figure?: 'forest' }
  | {
      skill: 'Speaking' | 'Writing'
      model: string
      checks: string[]
      figure?: 'leisure' | 'employment'
      words?: number
    }
)
export type Attempt = { value: string; sent?: boolean }
export type UnitLog = { read?: boolean; responses?: Record<string, Attempt> }
export type CourseLog = { last?: number; units?: Record<number, UnitLog> }
export const stages = ['ly-thuyet', 'bai-tap', 'luyen-thi']
export function url(id: number, stage = 0, applied = false) {
  return '#grammar/' + id + '/' + stages[stage] + (stage === 1 && applied ? '/van-dung' : '')
}
export function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
}
export function correct(question: Question, value: string) {
  const match = (s: string) =>
    normalize(s)
      .replace(/[.?!]$/, '')
      .trim()
  return question.answers.some((a) => match(a) === match(value))
}
export function examItems(exam: Exam) {
  return 'questions' in exam ? exam.questions.length : 1
}
export function status(unit: Lesson, exam: Exam, appliedCount: number, log?: UnitLog) {
  const core = unit.drills.flatMap((d) => d.questions)
  const counts = [1, core.length + appliedCount, examItems(exam)]
  const coreDone = core.filter((_, i) => log?.responses?.['1-' + i]?.sent).length
  const done = counts.map((count, i) =>
    i === 0
      ? Number(!!log?.read)
      : Array.from({ length: count }, (_, q) => log?.responses?.[i + '-' + q]?.sent).filter(Boolean)
          .length,
  )
  const next = counts.findIndex((c, i) => done[i] < c)
  const pc = Math.floor(done.reduce((sum, n, i) => sum + (100 * n) / counts[i], 0) / 3)
  return {
    coreDone,
    counts,
    done,
    next,
    pc,
    started: !!log?.read || Object.values(log?.responses ?? {}).some((r) => r.value.trim()),
  }
}
