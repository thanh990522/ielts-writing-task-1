import type { Exercise } from '../course.ts'

export type Grammar = {
  unit: number
  title: string
  formula: string
  example: string
  reason: string
  apply: string
  advanced: boolean
  questions: [Exercise, Exercise]
}
export type Placement = Grammar & { before: number | 'practice' }

// Square brackets and braces mark two related parts of the worked example.
export function focus(
  unit: number,
  before: Placement['before'],
  title: string,
  formula: string,
  example: string,
  reason: string,
  apply: string,
  recognise: Exercise,
  produce: Exercise,
  advanced = false,
): Placement {
  return {
    unit,
    before,
    title,
    formula,
    example,
    reason,
    apply,
    advanced,
    questions: [recognise, { ...produce, advanced }],
  }
}
export function fill(
  prompt: string,
  answer: string,
  why: string,
  ...alternatives: string[]
): Exercise {
  return { prompt, answer, why, alternatives, concepts: [], short: true, grammar: 'gap' }
}
export function revise(
  prompt: string,
  answer: string,
  why: string,
  ...alternatives: string[]
): Exercise {
  return { prompt, answer, why, alternatives, concepts: [], grammar: 'edit' }
}
export function fix(
  source: string,
  answer: string,
  why: string,
  ...alternatives: string[]
): Exercise {
  return revise('Giữ nguyên ý và sửa lỗi trong câu sau.\n' + source, answer, why, ...alternatives)
}

export function grammarText(g: Grammar) {
  return [
    'ngữ pháp',
    'grammar',
    g.title,
    g.formula,
    g.reason,
    g.apply,
    g.example.replace(/[\[\]{}]/g, ''),
    ...g.questions.map((t) => t.prompt),
  ].join(' ')
}
