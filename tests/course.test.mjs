import { test } from 'node:test'
import assert from 'node:assert/strict'
import { answerKey, integratedTopics, lessons, taskCount } from '../src/course.ts'
import { differences, review, words } from '../src/review.ts'

const exercise = (id, index) =>
  (integratedTopics.get(id) ?? lessons.find((l) => l.id === id)).tasks[index]

test('Every prompt has a usable answer and a unique progress key', () => {
  const keys = new Set()
  for (const lesson of lessons) {
    lesson.tasks.forEach((task, index) => {
      keys.add(answerKey(lesson.id, index))
      assert.ok(task.why && task.prompt && task.answer)
      if (task.report) assert.ok(words(task.answer).length >= 150)
      assert.deepEqual(review(task, task.answer), { same: true, issues: [], missing: [] })
      if (index < lesson.bookQuestions) return
      const variant = review(task, 'Indeed, ' + task.answer)
      assert.deepEqual(variant.issues, [], lesson.id)
      assert.deepEqual(variant.missing, [], lesson.id)
    })
  }
  assert.equal(keys.size, taskCount)
})

test('Reading the wrong data and reversing a trend generate separate feedback', () => {
  const result = review(exercise('10-3', 0), 'the percentage of rural households fell from 35% to 20%.')
  assert.ok(result.issues.some((s) => s.includes('30%') && s.includes('80%')))
  assert.ok(result.issues.some((s) => s.includes('chiều biến động')))
  assert.ok(result.issues.some((s) => s.includes('Viết hoa')))
})

test('Equivalent figure notation and singular head nouns are accepted', () => {
  const result = review(exercise('14-1', 0), 'The number of loans at West was 20000 in 2019.')
  assert.deepEqual(result.issues, [])
  const grammar = review(exercise('10-1', 0), 'The graph show household data between 2010 to 2020.')
  assert.ok(grammar.issues.some((s) => s.includes('shows')))
  assert.ok(grammar.issues.some((s) => s.includes('between')))
})

test('The comparison keeps the words on both sides of an insertion aligned', () => {
  const result = differences('Train use rose sharply in 2020.', 'Train use rose in 2020.')
  assert.deepEqual([...result.inputMatches], [0, 1, 2, 4, 5])
  assert.deepEqual([...result.answerMatches], [0, 1, 2, 3, 4])
})

test('A report needs an overview, supporting numbers and at least 150 words', () => {
  const result = review(exercise('18-1', 0), 'Buses were popular.')
  assert.ok(result.issues.some((s) => s.includes('147 từ')))
  assert.ok(result.issues.some((s) => s.includes('tổng quan')))
  assert.ok(result.issues.some((s) => s.includes('số liệu')))
})
import { plots } from '../src/plots.ts'
test('All printed pages, answer pages and illustrations are reachable', () => {
  const pages = new Set(),
    answers = new Set(),
    illustrations = new Set()
  for (const lesson of lessons.filter((l) => l.pages)) {
    lesson.pages.forEach((p) => pages.add(p))
    lesson.plots.forEach((name) => illustrations.add(name))
    for (const task of lesson.tasks) {
      if (task.plot) assert.ok(lesson.plots.includes(task.plot), lesson.id + ' ' + task.plot)
      const answer = task.key ?? lesson.key
      if (answer !== undefined) answers.add(answer)
    }
  }
  for (let i = 12; i <= 104; i++) assert.ok(pages.has(i), 'Missing ' + i)
  for (let i = 242; i <= 261; i++) assert.ok(answers.has(i), 'Missing ' + i)
  for (const n of answers) assert.ok(pages.has(n) || (n >= 242 && n <= 261))
  assert.deepEqual(illustrations, new Set(Object.keys(plots)))
  for (const [key, panels] of Object.entries(plots)) {
    for (const panel of panels) {
      if (panel.kind === 'table')
        panel.rows.forEach((row) => assert.equal(row.length, panel.rows[0].length, key))
      if (panel.series)
        for (const values of Object.values(panel.series)) {
          assert.equal(values.length, panel.labels.length, key)
          if (panel.kind === 'pie')
            assert.equal(
              values.reduce((a, b) => a + b),
              100,
              key,
            )
        }
    }
  }
})
test('Short answers accept variants, grouped words and identify the incorrect blank', () => {
  assert.ok(review(exercise('1-1', 0), 'Line Chart').same)
  assert.ok(review(exercise('4-2', 1), 'negligibly, slightly, marginally').same)
  assert.ok(review(exercise('4-3', 1), 'increase rapidly').same)
  const task = exercise('5-1', 0)
  assert.ok(review(task, 'from, to, between, and').same)
  const result = review(task, 'from / to / in / and')
  assert.equal(result.issues.length, 1)
  assert.match(result.issues[0], /Ô 3.*between/)
  assert.ok(review(exercise('5-2', 19), 'of').same)
})
test('Report dates can be paraphrased and decimal percentages stay distinct', () => {
  const intro = exercise('2-4', 0)
  assert.deepEqual(
    review(intro, 'The graph shows the number of cars per household in Britain between 1971 and 2007.')
      .issues,
    [],
  )
  const data = { answer: 'The rate rose to 3.5%.', concepts: [] }
  assert.match(review(data, 'The rate rose to 35%.').issues[0], /3\.5%/)
  assert.match(review(data, 'The rate is predicted to rose to 3.5%.').issues[0], /nguyên thể/)
})

test('Lesson labels follow the course order across chapters and keep saved IDs intact', () => {
  assert.equal(lessons.length, 43)
  for (const [i, lesson] of lessons.entries()) {
    assert.equal(lesson.lessonLabel, 'Lesson ' + String(i + 1).padStart(2, '0'))
    assert.equal(lesson.numberedTitle, lesson.lessonLabel + ' · ' + lesson.title)
  }
  assert.equal(lessons.find((l) => l.id === '7-3').lessonLabel, 'Lesson 33')
  assert.equal(lessons.find((l) => l.id === '7-2').lessonLabel, 'Lesson 34')
  assert.equal(lessons.at(-1).lessonLabel, 'Lesson 43')
  assert.ok(!lessons.some((l) => integratedTopics.has(l.id)))
})
