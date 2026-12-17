import { test } from 'node:test'
import assert from 'node:assert/strict'
import { lessons, answerKey } from '../src/catalog.ts'
import { taskOne } from '../src/grammar/reports.ts'
import { taskTwo } from '../src/grammar/essays.ts'
import {
  paths,
  tabOrder,
  tabFor,
  lessonMeter,
  restoreLearning,
  reconcile,
  indices,
} from '../src/path.ts'
import { allSteps, stepMap, defaultPlan, meetingStep, milestones } from '../src/schedule.ts'
import {
  searchText,
  questionText,
  needsAnalysis,
  questionFigure,
  optionsFor,
} from '../src/book/program.ts'
import { lessonHomework, validate, statsFor } from '../src/classroom.ts'
import { review, inspectBlanks } from '../src/review.ts'
import { findReviews } from '../src/attempts.ts'
import { activityQuestions, begin, skillBank } from '../src/skillBank.ts'

test('Each Writing lesson teaches a contextual rule immediately before the linked exercise', () => {
  assert.deepEqual(Object.keys({ ...taskOne, ...taskTwo }).sort(), lessons.map((l) => l.id).sort())
  assert.equal(new Set(lessons.map((l) => l.grammar.unit)).size, 18)
  const prompts = new Set()
  for (const l of lessons) {
    const { id, grammar: g } = l,
      b = paths[id],
      order = tabOrder(id)
    const idx = b.findIndex((t) => t.grammarBefore !== undefined)
    const anchor = order[order.indexOf(idx) + 1]
    assert.equal(anchor, b[idx].grammarBefore)
    assert.ok(b[anchor].range && b[anchor].workshop !== 'homework', id)
    assert.ok(order.indexOf(idx) > 0 && order.slice(0, order.indexOf(idx)).some((i) => !b[i].range))
    assert.equal(b[order.at(-1)].workshop, 'homework')
    assert.deepEqual(
      [...order].sort((x, y) => x - y),
      b.map((_, i) => i),
    )
    assert.equal(new Set(stepMap[id]).size, stepMap[id].length)
    assert.ok(g.title && g.reason && g.apply && g.formula && searchText(l).includes(g.formula))
    assert.match(g.example, /\[[^\]]+\]/)
    assert.match(g.example, /\{[^}]+\}/)
    assert.equal(g.example.replace(/\[[^\]]+\]|\{[^}]+\}/g, '').match(/[{}\[\]]/), null)
    assert.deepEqual(indices(b[idx].range), [l.tasks.length - 2, l.tasks.length - 1])
    for (const i of indices(b[idx].range)) {
      const t = l.tasks[i]
      assert.equal(tabFor(l, i), idx)
      assert.equal(questionText(id, i, t), t.prompt)
      assert.equal(needsAnalysis(id, i), false)
      assert.deepEqual(questionFigure(l, b[idx], i), {})
      assert.deepEqual(optionsFor(id, i), [])
      assert.ok(t.why && t.answer && t.prompt)
      assert.ok(!prompts.has(t.prompt), id)
      prompts.add(t.prompt)
      assert.equal(t.grammar, i === l.tasks.length - 2 ? 'gap' : 'edit')
      for (const value of [t.answer, ...t.alternatives]) {
        assert.deepEqual(
          review(t, value),
          { same: true, issues: [], missing: [] },
          id + ' ' + value,
        )
        if (t.short) {
          const slots = inspectBlanks(t, value)
          assert.equal(slots.length, value.split(' / ').length, id)
          assert.ok(slots.every((x) => x.correct && x.answer))
        } else {
          assert.equal(t.advanced, g.advanced)
          assert.ok(review(t, value.slice(0, -1)).issues.length, id)
        }
      }
      const key = answerKey(id, i)
      assert.ok(allSteps.has('q' + key))
      assert.equal(findReviews({ [key]: { submitted: '???' } })[0]?.id, key)
    }
  }
  assert.equal(prompts.size, 134)
})
test('Previously completed Writing lessons keep answers and homework, with only the two new tasks pending', () => {
  for (const { l, h } of lessonHomework({ closed: [] })) {
    const id = l.id,
      b = paths[id]
    const tab = tabFor(l, l.tasks.length - 2)
    const grammarSet = { ...h, tab, id: 'grammar-' + id }
    assert.deepEqual(validate({ version: 1, closed: [], homework: [grammarSet] }).homework, [
      grammarSet,
    ])
    const old = stepMap[id].filter(
      (s) => !indices(b[tab].range).some((i) => s === 'q' + answerKey(id, i)),
    )
    const answers = Object.fromEntries(
      l.tasks
        .slice(0, -2)
        .map((t, i) => [answerKey(id, i), { submitted: t.answer, draft: t.answer }]),
    )
    const p = restoreLearning({
      done: [id],
      read: old.filter((s) => s.startsWith('r')).map((s) => s.slice(1)),
      answers,
    })
    assert.deepEqual(milestones(p), old)
    const meter = lessonMeter(l, p)
    assert.equal(meter.total - meter.done, 2)
    assert.equal(statsFor(h, p).complete, true)
    const m = defaultPlan.find((m) => m.lessons.includes(id))
    for (const i of indices(b[tab].range)) {
      assert.equal(statsFor(grammarSet, p).question, i)
      assert.equal(
        meetingStep(m, l, new Set(milestones(p))),
        '#tap/' + id + '/' + (i + 1) + '/buoi/' + m.id,
      )
      answers[answerKey(id, i)] = { submitted: l.tasks[i].answer }
    }
    assert.equal(statsFor(grammarSet, p).complete, true)
    assert.ok(reconcile(p).done.includes(id))
  }
})
test('An optional grammar pair is available for future skill lessons, never for timed exams', () => {
  for (const bank of skillBank) {
    const questions = [{ prompt: 'Choose the main idea', answer: 'A', why: 'Main idea' }]
    const a = { id: bank.id, mode: 'lesson', questions, grammar: taskTwo['22-3'] }
    assert.deepEqual(activityQuestions(a), [...a.grammar.questions, ...questions])
    assert.deepEqual(begin(a, 0).answers, ['', '', ''])
    assert.deepEqual(activityQuestions({ ...a, grammar: undefined }), questions)
    assert.deepEqual(begin({ ...a, mode: 'exam', minutes: 15 }, 0), {
      answers: [''],
      deadline: 900000,
    })
  }
})
