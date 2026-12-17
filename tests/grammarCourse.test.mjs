import { test } from 'node:test'
import assert from 'node:assert/strict'
import { course, matching, validGrammarId } from '../src/grammarCourse/index.ts'
import { correct, url } from '../src/grammarCourse/model.ts'
import { countWords } from '../src/wordCount.ts'
import { canonicalLink, restoreLearning } from '../src/path.ts'

const { list } = course()
test('Grammar follows the twenty Collins topics and their Exam practice skills in order', () => {
  assert.deepEqual(
    list.map((l) => l.id),
    Array.from({ length: 20 }, (_, i) => i + 1),
  )
  assert.equal(list.map((l) => l.exam.skill[0]).join(''), 'SWRLLWRSWRLSLSRWRSLW')
  for (const l of list) {
    assert.ok(validGrammarId(String(l.id)))
    assert.equal(l.href, canonicalLink(url(l.id, 0)))
    assert.equal(l.rules.length, 4)
    for (const [name, form, reason, example] of l.rules) {
      assert.ok(name && form && reason)
      assert.match(example, /\[[^\]]+\]/)
    }
    assert.ok(l.tip)
    assert.equal(l.drills.length, 2)
    assert.equal(l.application.questions.length, 3)
    assert.ok(l.application.text && l.application.tip)
    assert.ok(l.drills.every((d) => d.questions.length >= 3))
    if ('model' in l.exam) {
      assert.equal(l.exam.checks.length, 3)
      assert.ok(countWords(l.exam.model) >= (l.exam.words ?? 75), l.topic)
    } else assert.ok(l.exam.questions.length >= 3)
  }
  assert.equal(validGrammarId('21'), false)
})

test('Every objective activity has a usable key, a unique answer for choices, and feedback', () => {
  let drills = 0,
    examItems = 0
  for (const l of list) {
    const exercises = [...l.drills.flatMap((d) => d.questions), ...l.application.questions]
    const exam = l.exam.questions ?? []
    drills += exercises.length
    examItems += exam.length
    for (const q of [...exercises, ...exam]) {
      assert.equal(q.prompt.split('___').length, 2)
      assert.ok(q.why.length > 10)
      assert.ok(q.answers.every((a) => a.trim() && correct(q, ' ' + a.toUpperCase() + ' ')))
      assert.ok(!correct(q, ''))
      if (q.choices) assert.equal(q.choices.filter((c) => correct(q, c)).length, 1)
    }
  }
  assert.equal(drills, 180)
  assert.equal(examItems, 51)
  assert.ok(correct(list[2].drills[1].questions[0], '’d recorded'))
})

test('Grammar search accepts bilingual terms and numbered units', () => {
  for (const [query, id] of [
    ['cau dieu kien', 14],
    ['reported speech', 15],
    ['Unit 02', 2],
    ['Grammar 18', 18],
    ['Lesson 05', 5],
    ['wildlife', 19],
  ]) {
    assert.deepEqual(
      matching(query).map((l) => l.id),
      [id],
    )
  }
})

test('Grammar drafts survive Writing reconciliation, and submitted answers count separately by unit and stage', () => {
  const log = { last: 1, units: { 1: { read: true, responses: { '1-0': { value: 'shines' } } } } }
  const restored = restoreLearning({
    done: [],
    answers: {},
    read: [],
    notes: {},
    saved: [],
    dates: [],
    grammar: log,
  })
  assert.deepEqual(restored.grammar, log)
  assert.deepEqual(restored.done, [])
  assert.equal(course(log).active.href, url(1, 1))
  assert.equal(course(log).active.state.pc, 33)
  for (let i = 0; i < 6; i++) log.units[1].responses['1-' + i] = { value: 'attempt', sent: true }
  assert.equal(course(log).active.href, url(1, 1, true))
  for (let i = 6; i < 9; i++) log.units[1].responses['1-' + i] = { value: 'attempt', sent: true }
  assert.equal(course(log).active.href, url(1, 2))
  log.units[1].responses['2-0'] = { value: 'test', sent: true }
  const result = course(log)
  assert.equal(result.complete, 1)
  assert.equal(result.pc, 5)
  assert.equal(result.active, undefined)
  assert.equal(result.list[1].state.pc, 0)
  assert.equal(result.list[0].href, url(1, 0))
})
