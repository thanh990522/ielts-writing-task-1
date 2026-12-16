import { test } from 'node:test'
import assert from 'node:assert/strict'
import { integratedTopics, lessons } from '../src/course.ts'
import { blankValues, inspectBlanks, review } from '../src/review.ts'
import { findReviews, recordResponse } from '../src/attempts.ts'

const exercise = lessons.find((l) => l.id === '5-1').tasks[0]

test('Each inline field corresponds to a single book answer, including currency and alternatives', () => {
  for (const t of lessons.flatMap((l) => l.tasks).filter((t) => t.prompt.includes('___'))) {
    const slots = inspectBlanks(t, t.answer)
    assert.equal(slots.length, t.answer.split(' / ').length, t.prompt)
    assert.ok(
      slots.every((s) => s.correct),
      t.prompt,
    )
    for (const alternate of t.alternatives || [])
      assert.ok(inspectBlanks(t, alternate).every((s) => s.correct))
  }
  assert.deepEqual(blankValues(exercise, 'from//between/and'), ['from', '', 'between', 'and'])
  assert.deepEqual(
    inspectBlanks(exercise, 'from//between/and').map((s) => s.correct),
    [true, false, true, true],
  )
  assert.equal(review(exercise, 'from / to / between and / ').same, false)
  assert.equal(review(exercise, 'from, to, between, and').same, true)
  assert.equal(review(exercise, 'from/to/between/and/extra').same, false)
  assert.equal(review(exercise, 'from/to/between/and').same, true)
})
test('Review follows the latest attempt, keeps the previous answer during a retry, and respects dismissal', () => {
  const id = '5-1-0'
  const wrong = 'from/to/in/and'
  const answers = { [id]: recordResponse(undefined, wrong, false) }
  assert.equal(findReviews(answers).length, 0)
  answers[id] = recordResponse(answers[id], wrong, true)
  assert.match(findReviews(answers)[0].reason, /Ô 3/)
  answers[id].reviewed = true
  assert.equal(findReviews(answers).length, 0)
  answers[id] = recordResponse(answers[id], wrong, true)
  assert.equal(findReviews(answers).length, 1)
  answers[id] = recordResponse(answers[id], '', false)
  answers[id] = recordResponse(answers[id], 'from', false)
  assert.equal(answers[id].previous, wrong)
  assert.equal(findReviews(answers)[0].editing, true)
  answers[id] = recordResponse(answers[id], exercise.answer, true)
  assert.equal(answers[id].previous, wrong)
  assert.equal(findReviews(answers).length, 0)
})
test('A valid change in wording is not automatically treated as a mistake', () => {
  const t = integratedTopics.get('10-1').tasks[0]
  const ans = 'In fact, ' + t.answer
  assert.equal(review(t, ans).same, false)
  assert.equal(findReviews({ '10-1-0': { draft: ans, submitted: ans } }).length, 0)
})
