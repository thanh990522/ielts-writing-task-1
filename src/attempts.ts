import { answerKey, lessons, type Exercise } from './catalog.ts'
import { review } from './review.ts'

export type Response = {
  analysis?: string
  draft: string
  submitted?: string
  previous?: string
  reviewed?: boolean
}

export function recordResponse(
  last: Response | undefined,
  text: string,
  submit: boolean,
): Response {
  const previous = last?.submitted ?? last?.previous
  return {
    draft: text,
    analysis: last?.analysis,
    submitted: submit ? text : undefined,
    previous,
    reviewed: submit ? false : last?.reviewed,
  }
}

export function reviewReason(task: Exercise, answer?: Response) {
  const last = answer?.submitted ?? answer?.previous
  if (!last || answer?.reviewed) return null
  const { issues, missing } = review(task, last)
  if (issues.length) return issues[0]
  if (missing.length) return 'Đối chiếu với mẫu · ' + missing.join(', ')
  return null
}
export function findReviews(answers: Record<string, Response>) {
  return lessons.flatMap((lesson) =>
    lesson.tasks.flatMap((task, index) => {
      const id = answerKey(lesson.id, index)
      const response = answers[id]
      const reason = reviewReason(task, response)
      return reason ? [{ lesson, index, id, task, reason, editing: !response.submitted }] : []
    }),
  )
}
export type ReviewItem = ReturnType<typeof findReviews>[number]
