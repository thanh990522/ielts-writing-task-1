import type { Exercise } from '../course.ts'
import type { Guide, TopicNode } from '../book/guides.ts'

export type Seminar = {
  title: string
  intro: Guide
  check: Exercise
  focus: Guide
  tip: string
  practice: [Exercise, Exercise]
  homework: [Exercise, Exercise]
}
export function concept(
  title: string,
  rule: string,
  example: string,
  ...points: TopicNode[]
): Guide {
  return { title, rule, example, points }
}
export function gap(
  prompt: string,
  answer: string,
  why: string,
  ...alternatives: string[]
): Exercise {
  return { prompt, answer, why, alternatives, short: true, concepts: [] }
}
export function write(
  prompt: string,
  answer: string,
  why: string,
  terms = '',
  advanced = false,
): Exercise {
  return {
    prompt,
    answer,
    why,
    concepts: terms ? terms.split(';') : [],
    advanced,
    paragraph: answer.length > 174,
  }
}
export function seminar(
  title: string,
  intro: Guide,
  check: Exercise,
  focus: Guide,
  tip: string,
  p1: Exercise,
  p2: Exercise,
  h1: Exercise,
  h2: Exercise,
): Seminar {
  return { title, intro, check, focus, tip, practice: [p1, p2], homework: [h1, h2] }
}
