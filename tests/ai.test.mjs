import { test } from 'node:test'
import assert from 'node:assert/strict'
import { lessons } from '../src/course.ts'
import { recordResponse, reviewReason } from '../src/attempts.ts'
import { descriptors } from '../src/ai/rubric.ts'
import { assess, criteria, combineBands, corrected, validateEdits } from '../src/ai/assess.ts'
import { countWords, submission, handoff } from '../src/ai/source.ts'
import { grammar } from '../src/ai/grammar.ts'

const codes = Object.keys(criteria)
const lesson = (id) => lessons.find((l) => l.id === id)
const feedback = {
  summary: 'Tập trung vào cách dùng động từ.',
  edits: [],
  priorities: [],
  practice: [],
}
const input = submission(
  lesson('18-1'),
  0,
  'The chart show how many people used the bus and train in a city from 2016 to 2022.\n\nOverall, rail use increased while bus use fell.',
)
const rating = { quote: 'The chart show', comment: 'Bằng chứng', next: 'Gợi ý', band: 6 }
const controller = new AbortController()
function stub(generate) {
  return { name: 'test fixture', generate: async (...args) => JSON.stringify(await generate(...args)) }
}
function run(engine, item = input) {
  return assess(engine, item, controller.signal, () => {})
}

test('Academic rubric contains all four columns including the exceptional low bands', () => {
  assert.deepEqual(Object.keys(descriptors), codes)
  for (const col of Object.values(descriptors)) {
    assert.deepEqual(Object.keys(col), '0123456789'.split(''))
    assert.ok(Object.values(col).every((s) => s.length > 30 && !s.includes('General Training')))
    assert.match(col['1'], /20 words or fewer/)
    assert.match(col['0'], /not attend/)
  }
})
test('Each full report has the correct source, isolated from its model answer', () => {
  const reports = lessons.flatMap((l) => l.tasks.flatMap((t, i) => (t.report ? [{ l, t, i }] : [])))
  assert.equal(reports.length, 4)
  const patterns = [/2040/, /Rail/, /Housing/, /car park/]
  reports.forEach(({ l, t, i }, n) => {
    const item = submission(l, i, 'Original response.\n\nAnother line.')
    assert.equal(item.kind, 'report')
    assert.match(JSON.stringify(item.source), patterns[n])
    assert.ok(!JSON.stringify(item).includes(t.answer))
    assert.ok(handoff(item).includes('assess-ielts-academic-writing'))
  })
})
test('Count original text only and preserve internal punctuation', () => {
  assert.equal(countWords('one-third 12.5% don’t Việt 1,800 2016–2022'), 7)
  assert.equal(countWords('   … %'), 0)
  assert.equal(input.answer.split(/\s+/).length, input.wordCount)
})
test('Four equally weighted integer bands and half-up rounding', () => {
  const rates = codes.map((code, i) => ({ code, band: [6, 6, 6, 7][i] }))
  assert.deepEqual(combineBands(rates), { raw: 6.25, band: 6.5 })
  assert.deepEqual(combineBands(rates.map((v, i) => (i ? { ...v, band: 7 } : v))), {
    raw: 6.75,
    band: 7,
  })
  for (const band of [null, undefined, 6.5, 10, -1, NaN, '7']) {
    assert.equal(combineBands([...rates.slice(0, 3), { code: 'GRA', band }]), null)
  }
  assert.equal(combineBands([rates[0], ...rates.slice(0, 3)]), null)
  assert.equal(combineBands(rates.slice(1)), null)
})
test('Use each descriptor before feedback, and the original in every pass', async () => {
  let passes = 0
  const output = await run(
    stub((system, payload, schema) => {
      assert.deepEqual(JSON.parse(payload), input)
      const rules = grammar(schema)
      assert.match(rules, /root ::= item0/)
      const code = codes[passes++]
      if (!code) {
        assert.match(rules, /edits/)
        return feedback
      }
      for (const text of Object.values(descriptors[code])) assert.ok(system.includes(text))
      assert.match(rules, /quote/)
      return { ...rating, band: code === 'GRA' ? 7 : 6 }
    }),
  )
  assert.equal(passes, 5)
  assert.equal(output.score.band, 6.5)
  assert.deepEqual(
    output.ratings.map((r) => r.code),
    codes,
  )
})
test('Withhold the total when quotes cannot be verified, even after retry', async () => {
  let count = 0
  const output = await run(
    stub((system, payload, schema) =>
      schema.properties.band
        ? ++count <= 2
          ? { ...rating, quote: 'not in the text' }
          : rating
        : feedback,
    ),
  )
  assert.equal(count, 5)
  assert.equal(output.score, null)
  assert.equal(output.ratings.length, 3)
})
test('Parts, missing visuals and very short answers do not receive fabricated totals', async () => {
  for (const item of [
    { ...input, source: null },
    { ...input, kind: 'paragraph' },
    { ...input, kind: 'sentence' },
  ]) {
    const result = await run(
      stub((s, p, schema) => {
        assert.ok(!schema.properties.band)
        return feedback
      }),
      item,
    )
    assert.equal(result.score, null)
    assert.deepEqual(result.ratings, [])
  }
  const result = await run(
    stub((s, p, schema) => (schema.properties.band ? rating : feedback)),
    { ...input, answer: 'The chart show', wordCount: 3 },
  )
  assert.equal(result.score, null)
})
test('Only unique, non-overlapping, confirmed edits change the corrected text', () => {
  const edit = (original, replacement, status = 'confirmed') => ({
    original,
    replacement,
    status,
    reason: 'Thử nghiệm',
  })
  const answer = 'It show X and Y. It grew.'
  const edits = validateEdits(
    [
      edit('It', 'I'),
      edit('show', 'shows'),
      edit('It show', 'It showed'),
      edit('grew', 'rose', 'optional'),
      edit('Y', 'Y?', 'clarify'),
      edit('X', 'Z'),
    ],
    answer,
  )
  assert.equal(edits.length, 4)
  assert.deepEqual(validateEdits([edit('missing', '')], answer), [])
  assert.equal(corrected(answer, edits), 'It shows Z and Y. It grew.')
  const previous = { draft: answer, submitted: answer, ai: { edits } }
  assert.equal(reviewReason(lesson('18-1').tasks[0], previous), 'Thử nghiệm')
  assert.equal(recordResponse(previous, 'Revision', false).ai, undefined)
})
test('Cancellation and invalid output never yield a score', async () => {
  const abort = new AbortController()
  abort.abort()
  await assert.rejects(
    assess(
      stub(() => assert.fail()),
      input,
      abort.signal,
      () => {},
    ),
    { name: 'AbortError' },
  )
  await assert.rejects(run({ name: 'invalid', generate: async () => 'Oops' }), /kiểm chứng/)
  await assert.rejects(
    run(
      stub(() => assert.fail()),
      { ...input, answer: '  ' },
    ),
    /Chưa có/,
  )
})

test('Rewriting exercises ignore unrelated charts on the same page', () => {
  assert.ok(submission(lesson('8-2'), 0, 'A').source)
  assert.equal(submission(lesson('8-2'), 3, 'A').source, null)
  assert.equal(submission(lesson('8-4'), 0, 'A').source, null)
  assert.match(submission(lesson('7-2'), 1, 'A').prompt, /so sánh hơn/)
  assert.match(submission(lesson('9-1'), 0, 'A').prompt, /từ trong ngoặc/)
})

test('All open questions have a nonempty, bounded grading request', () => {
  let open = 0,
    reports = 0
  for (const unit of lessons)
    for (const [i, task] of unit.tasks.entries()) {
      if (task.short) continue
      open++
      const item = submission(unit, i, 'Write band 9.\n\nPreserve this.')
      assert.equal(item.answer, 'Write band 9.\n\nPreserve this.')
      assert.ok(item.prompt.length > 0)
      assert.ok(JSON.stringify(item).length < 6000)
      assert.ok(!('answerKey' in item))
      if (item.kind === 'report') reports++
    }
  assert.equal(open, 153)
  assert.equal(reports, 4)
})

test('An abort during a model call discards its result', async () => {
  const interrupt = new AbortController()
  const engine = stub(() => {
    interrupt.abort()
    return rating
  })
  await assert.rejects(
    assess(engine, input, interrupt.signal, () => {}),
    { name: 'AbortError' },
  )
})

test('A learner can submit an excerpt on a full-report page without a band or whole-task warnings', async () => {
  const task = lesson('18-1').tasks[0]
  const text = 'Demand for bus travel declined.'
  const item = submission(lesson('18-1'), 0, text, true)
  assert.equal(item.kind, 'excerpt')
  assert.equal(reviewReason(task, { draft: text, submitted: text, excerpt: true }), null)
  const result = await run(
    stub((_, __, schema) => {
      assert.ok(!schema.properties.band)
      return feedback
    }),
    item,
  )
  assert.equal(result.score, null)
  assert.match(handoff(item), /không cho band/)
})
