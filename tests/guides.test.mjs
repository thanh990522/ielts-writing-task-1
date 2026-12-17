import { test } from 'node:test'
import assert from 'node:assert/strict'
import { reportLessons as lessons } from '../src/catalog.ts'
import { plots } from '../src/plots.ts'
import { paths } from '../src/path.ts'
import { searchText } from '../src/book/program.ts'
import { guideFor } from '../src/book/guides.ts'

test('Every theory tab has a short guide and every practice tab has a related guide', () => {
  let theory = 0,
    practice = 0
  for (const lesson of lessons) {
    let reference
    for (const [i, b] of paths[lesson.id].entries()) {
      const guide = guideFor(lesson, i)
      if (b.range) {
        practice++
        assert.equal(guide, undefined)
        assert.ok(reference?.rule)
        continue
      }
      theory++
      assert.ok(guide?.title.trim(), lesson.id + '/' + i)
      assert.ok(guide.rule.length > 4 && guide.rule.length <= 95, guide.rule)
      assert.ok(guide.points.length > 0 && guide.points.length <= 4)
      assert.ok(guide.points.every(([name, details]) => name && details))
      assert.ok(searchText(lesson).includes(guide.title))
      assert.ok(!guide.title.includes('**'))
      reference = guide
    }
  }
  assert.equal(theory, 113)
  assert.equal(practice, 218)
})

test('Topic links lead to existing theory steps. Reference figures are present in the lesson viewer', () => {
  let maps = 0,
    links = 0
  for (const lesson of lessons) {
    for (const [i, block] of paths[lesson.id].entries()) {
      const guide = guideFor(lesson, i)
      if (!guide) continue
      for (const chart of guide.charts ?? []) assert.ok(plots[chart]?.length, chart)
      for (const part of block.parts)
        if (part.kind === 'figure') assert.ok(guide.charts?.includes(part.name), part.name)
      if (guide.diagram === 'map') {
        maps++
        for (const [, , to] of guide.points) {
          const [id, index] = to.split('/')
          const destination = lessons.find((l) => l.id === id)
          assert.ok(destination && guideFor(destination, +index), to)
          links++
        }
      }
    }
  }
  assert.equal(maps, 5)
  assert.equal(links, 20)
})

test('Chart reading examples keep endpoints and differences distinct', () => {
  const [start, end] = [2, 4].map((index) => plots.london[0].series.Passengers[index])
  const london = guideFor(
    lessons.find((l) => l.id === '5-1'),
    1,
  )
  for (const n of [start, end, start - end]) assert.ok(london.rule.includes(String(n)))
  const [first, second] = plots.declineBy[0].series.Percentage
  const contrast = guideFor(
    lessons.find((l) => l.id === '5-1'),
    2,
  )
  assert.ok(contrast.example.includes(first - second + ' percentage points'))
  assert.ok(contrast.example.includes('to ' + second + '%'))
})
