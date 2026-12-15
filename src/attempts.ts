import { lessons, type Exercise } from './course.ts'
import { review } from './review.ts'

import type { Assessment } from './ai/assess.ts'

export type Response = {
  ai?: Assessment
  analysis?: string
  excerpt?: boolean
  draft: string
  submitted?: string
  previous?: string
  reviewed?: boolean
}

export function recordResponse(last: Response | undefined, text: string, submit: boolean): Response {
  const previous = last?.submitted ?? last?.previous
  return {
    draft: text,
    excerpt: last?.excerpt,
    analysis: last?.analysis,
    submitted: submit ? text : undefined,
    previous,
    reviewed: submit ? false : last?.reviewed,
  }
}

export function reviewReason(task: Exercise, answer?: Response) {
  const last = answer?.submitted ?? answer?.previous
  if (!last || answer?.reviewed) return null
  const correction = answer?.ai?.edits.find((edit) => edit.status === 'confirmed')
  if (correction) return correction.reason
  const { issues, missing } = review(task, last, answer?.excerpt)
  if (issues.length) return issues[0]
  if (missing.length) return 'Đối chiếu với mẫu · ' + missing.join(', ')
  return null
}
export function findReviews(answers: Record<string, Response>) {
  return lessons.flatMap((lesson) =>
    lesson.tasks.flatMap((task, index) => {
      const id = lesson.id + '-' + index
      const response = answers[id]
      const reason = reviewReason(task, response)
      return reason ? [{ lesson, index, id, task, reason, editing: !response.submitted }] : []
    }),
  )
}
export type ReviewItem = ReturnType<typeof findReviews>[number]
