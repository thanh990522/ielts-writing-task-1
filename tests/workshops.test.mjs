import { test } from 'node:test'
import assert from 'node:assert/strict'
import { lessons, answerKey } from '../src/course.ts'
import { lessonHomework, statsFor, validate } from '../src/classroom.ts'
import {
  paths,
  homeworkTabs,
  tabOrder,
  indices,
  currentStep,
  lessonMeter,
  restoreLearning,
} from '../src/path.ts'
import {
  questionText,
  optionsFor,
  needsAnalysis,
  questionFigure,
  searchText,
} from '../src/book/program.ts'
import { homeworkTally, milestones, tally } from '../src/schedule.ts'
import { workshops } from '../src/book/workshops.ts'
import { plots } from '../src/plots.ts'
import { review } from '../src/review.ts'

test('All lessons end with four distinct writing prompts and an assignable pair of homework questions', () => {
  const sets = lessonHomework({ closed: [] }).filter(({ l }) => !l.essayGuides)
  assert.equal(sets.length, 43)
  assert.deepEqual(Object.keys(workshops).sort(), lessons.map((l) => l.id).sort())
  const prompts = new Set(),
    figures = new Set()
  for (const { l, h } of sets) {
    const w = workshops[l.id],
      blocks = paths[l.id]
    assert.ok(w.tip && w.rule && w.example && searchText(l).includes(w.rule))
    const ordered = tabOrder(l.id).map((i) => blocks[i])
    assert.equal(h.tab, tabOrder(l.id).at(-1))
    assert.equal(ordered.at(-1).workshop, 'homework')
    assert.equal(ordered.at(-2).workshop, 'practice')
    assert.deepEqual(validate({ version: 1, closed: [], homework: [h] }).homework, [h])
    assert.deepEqual(indices(ordered.at(-2).range), [l.start, l.start + 1])
    assert.deepEqual(indices(ordered.at(-1).range), [l.start + 2, l.start + 3])
    for (const q of [l.start, l.start + 1, l.start + 2, l.start + 3]) {
      const t = l.tasks[q]
      assert.equal(questionText(l.id, q, t), t.prompt)
      assert.equal(needsAnalysis(l.id, q), false)
      assert.deepEqual(optionsFor(l.id, q), [])
      assert.ok(!prompts.has(t.prompt), t.prompt)
      prompts.add(t.prompt)
      const { tab } = currentStep(l, 'tap', String(q + 1), {})
      assert.equal(questionFigure(l, blocks[tab], q).figure, t.plot)
      if (t.plot || t.chart) figures.add(t.plot || t.chart)
      assert.ok(t.why && t.concepts.length && t.answer.endsWith('.'))
      if (t.report) assert.ok(t.advanced && t.answer.split('\n\n').length >= 4)
    }
  }
  assert.equal(prompts.size, 172)
  for (const fig of [
    'line',
    'bar',
    'table',
    'pie',
    'mixed',
    'map',
    'process',
    'rice',
    'airports',
    'canadaEducation',
  ])
    assert.ok(figures.has(fig))
  assert.equal(lessonHomework({ closed: ['1-1'] }).length, 66)
  assert.equal(lessonHomework({ closed: lessons.map((l) => l.id) }).length, 24)
})

test('Completing the old course does not submit new answers. Homework and teacher progress count the same work once', () => {
  for (const { l, h } of lessonHomework({ closed: [] })) {
    const answers = Object.fromEntries(
      l.tasks.slice(0, l.start).map((t, i) => [answerKey(l.id, i), { submitted: t.answer }]),
    )
    const p = restoreLearning({ done: [l.id, ...l.topics.map((t) => t.sourceId)], answers })
    const meter = lessonMeter(l, p)
    assert.equal(meter.total - meter.done, 4)
    const q = l.start + 2
    assert.equal(statsFor(h, p).question, q)
    answers[answerKey(l.id, q)] = { submitted: 'My answer.' }
    const steps = new Set(milestones(p))
    assert.equal(statsFor(h, p).question, q + 1)
    const total = homeworkTabs(l.id).flatMap((i) => indices(paths[l.id][i].range)).length
    assert.deepEqual(homeworkTally(l, steps), { submitted: total - 1, total })
    assert.equal(tally([l.id], steps).count, meter.done)
    answers[answerKey(l.id, q + 1)] = { submitted: 'Another answer.' }
    assert.ok(statsFor(h, p).complete)
  }
})

test('The transcribed figures, proportion language and nominal forms agree with the worked examples', () => {
  const [first, second] = Object.values(plots.canadaEducation[0].series)
  assert.equal(first[2] + first[3], 22)
  assert.equal(second[2] + second[3], 61)
  assert.equal(plots.airports[0].rows[1][4], 55.4)
  assert.equal(Math.max(...plots.rice[0].series.Indonesia), 130)
  const rate = workshops['5-1'].homework[1]
  assert.deepEqual(
    review(rate, 'The rate rose from 40% to 50%, an increase of 10 percentage points.').issues,
    [],
  )
  assert.ok(
    review(rate, 'The rate rose from 40% to 50%, an increase of 10%.').issues.some((x) =>
      x.includes('điểm phần trăm'),
    ),
  )
  assert.deepEqual(
    review(workshops['4-5'].practice[0], 'There was a steady increase in employment.').issues,
    [],
  )
})
