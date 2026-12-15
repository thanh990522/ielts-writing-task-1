import { test } from 'node:test'
import assert from 'node:assert/strict'
import { lessons, taskCount } from '../src/course.ts'
import { bookUnit, units } from '../src/book/blocks.ts'
import {
  sections,
  blocksFor,
  questionText,
  optionsFor,
  needsAnalysis,
  analysisNotes,
  searchText,
} from '../src/book/program.ts'
import { plots } from '../src/plots.ts'
import { review } from '../src/review.ts'
import { recordResponse } from '../src/attempts.ts'
import { submission } from '../src/ai/source.ts'

const core = lessons.filter((l) => l.pages)
const byId = (id) => lessons.find((l) => l.id === id)

test('Every printed lesson has its own reading path within the four book units', () => {
  assert.equal(core.length, 43)
  assert.equal(
    core.reduce((total, l) => total + l.tasks.length, 0),
    316,
  )
  assert.deepEqual(new Set(Object.keys(sections)), new Set(core.map((l) => l.id)))
  assert.deepEqual(
    core.filter((l) => l.chapterIndex === 6).map((l) => l.id),
    ['7-1', '7-3', '7-2', '7-4'],
  )
  units.forEach(({ pages: [first, last], start }, u) => {
    const members = core.filter((l) => bookUnit(l.chapterIndex) === u)
    assert.equal(members[0].id, start)
    assert.deepEqual(
      [...new Set(members.flatMap((l) => l.pages))],
      Array.from({ length: last - first + 1 }, (_, n) => first + n),
    )
    const references = members.flatMap(blocksFor).map((b) => b.page)
    assert.deepEqual(
      references,
      references.toSorted((a, b) => a - b),
    )
  })
})

test('Reading precedes practice and every question appears exactly once, including homework', () => {
  let total = 0
  for (const l of lessons) {
    const blocks = blocksFor(l)
    assert.ok(!blocks[0].range && blocks[0].parts.length)
    const order = []
    for (const b of blocks) {
      assert.ok(b.title.trim())
      if (l.pages) assert.ok(l.pages.includes(b.page), l.id)
      if (b.range) {
        const [first, last] = b.range
        assert.ok(first <= last)
        for (let i = first; i <= last; i++) order.push(i)
      }
    }
    assert.deepEqual(
      order,
      l.tasks.map((_, i) => i + 1),
      l.id,
    )
    total += order.length
  }
  assert.equal(total, taskCount)
  assert.ok(
    blocksFor(byId('3-2'))
      .slice(0, 4)
      .every((b, i) => !!b.range === (i % 2 === 1)),
  )
})

test('All exercises have readable prompts, valid quick choices and corresponding analysis keys', () => {
  for (const l of lessons)
    l.tasks.forEach((t, i) => {
      const label = l.id + ' number ' + (i + 1)
      assert.ok(questionText(l.id, i, t).trim(), label)
      const options = optionsFor(l.id, i)
      if (options.length)
        assert.ok(
          options.some((v) => review(t, v).same),
          label,
        )
      if (needsAnalysis(l.id, i)) assert.ok(analysisNotes[l.id][i], label)
      if (t.prompt.includes('___')) assert.equal(questionText(l.id, i, t), t.prompt)
    })
  const alternatives = byId('9-2').tasks[0].alternatives
  assert.equal(alternatives.length, 3)
  for (const value of alternatives) assert.ok(review(byId('9-2').tasks[0], value).same)
})

test('Lesson figures and table columns are accounted for and models are searchable', () => {
  for (const l of core) {
    const used = new Set(l.tasks.map((t) => t.plot).filter(Boolean))
    for (const part of blocksFor(l).flatMap((b) => b.parts)) {
      if (part.kind === 'figure') used.add(part.name)
      if (part.kind === 'table')
        assert.ok(
          part.rows.every((r) => r.length === part.rows[0].length && r.every((s) => s.trim())),
          l.id,
        )
    }
    for (const name of used) assert.ok(plots[name]?.length, name)
    for (const name of l.plots ?? []) assert.ok(used.has(name), name)
  }
  assert.ok(searchText(byId('9-2')).includes(byId('9-2').example))
  assert.ok(searchText(byId('4-1')).includes('a fluctuation'))
})

test('Analysis survives edits, submission and retry separately from the writing sent for grading', () => {
  const analysis = 'Keep this personal note'
  const draft = recordResponse({ draft: '', analysis }, 'Introduction.', false)
  const submitted = recordResponse(draft, draft.draft, true)
  const retry = recordResponse(submitted, '', false)
  assert.equal(retry.analysis, analysis)
  assert.equal(retry.previous, 'Introduction.')
  const item = submission(byId('1-3'), 0, submitted.submitted)
  assert.match(item.prompt, /UK acid rain emissions/)
  assert.ok(!JSON.stringify(item).includes(analysis))
})

test('The alternative model sentences printed on pages 258 and 259 are accepted', () => {
  const exercises = [...byId('9-1').tasks.slice(0, 2), byId('9-2').tasks[0]]
  assert.deepEqual(
    exercises.map((t) => t.alternatives.length),
    [2, 1, 3],
  )
  for (const t of exercises)
    for (const text of t.alternatives)
      assert.deepEqual(review(t, text), { same: true, issues: [], missing: [] })
})
