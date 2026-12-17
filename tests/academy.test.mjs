import { skillBank, begin, isComplete, activityLink } from '../src/skillBank.ts'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  essayLessons,
  chapterIndexFor,
  chapterKey,
  chapterLink,
  lessons,
  reportLessons,
  writingCourses,
  taskCount,
  answerKey,
} from '../src/catalog.ts'
import { countWords } from '../src/wordCount.ts'
import {
  exams,
  formats,
  allowed,
  finish,
  changeAttempt,
  remaining,
  startAttempt,
  exportText,
} from '../src/exam.ts'
import { review } from '../src/review.ts'
import { guideFor } from '../src/book/guides.ts'
import { paths, canonicalLink, tabFor, restoreLearning, lessonMeter } from '../src/path.ts'
import { lessonHomework, statsFor, validate } from '../src/classroom.ts'
import { defaultPlan, stepMap, milestones, allSteps } from '../src/schedule.ts'

test('Task 2 learning, exercises, keys, schedule and bookmarks share stable IDs', () => {
  assert.equal(essayLessons.length, 24)
  assert.equal(taskCount, 793)
  assert.deepEqual(
    skillBank.map((s) => s.id),
    ['reading', 'listening', 'speaking'],
  )
  assert.deepEqual(
    writingCourses.flatMap((c) => c.lessons),
    lessons,
  )
  assert.equal(lessons.length, 67)
  assert.equal(new Set(lessons.map((l) => l.id)).size, lessons.length)
  assert.equal(
    new Set(lessons.flatMap((l) => l.tasks.map((_, i) => answerKey(l.id, i)))).size,
    taskCount,
  )
  assert.deepEqual(
    defaultPlan.slice(0, 14).flatMap((m) => m.lessons),
    reportLessons.map((l) => l.id),
  )
  assert.equal(reportLessons.flatMap((l) => stepMap[l.id]).length, 738)
  assert.equal(allSteps.size, 954)
  const sets = lessonHomework({ closed: reportLessons.map((l) => l.id) })
  assert.equal(sets.length, 24)
  const prompts = new Set()
  for (const [i, { l, h }] of sets.entries()) {
    assert.equal(l.lessonNumber, i + 1)
    assert.equal(l.tasks.length, 7)
    const chapter = chapterLink(l.chapterIndex)
    assert.equal(canonicalLink(chapter), chapter)
    assert.equal(chapterIndexFor(chapter.slice(8)), l.chapterIndex)
    assert.deepEqual(
      paths[l.id].map((b) => b.range ?? null),
      [null, [1, 1], null, [2, 3], [4, 5], [6, 7]],
    )
    assert.equal(h.tab, 4)
    assert.deepEqual(validate({ version: 1, closed: [], homework: [h] }).homework, [h])
    for (const tab of [0, 2]) {
      const guide = guideFor(l, tab)
      assert.ok(guide.rule && guide.title && guide.example && guide.points.length >= 3)
    }
    l.tasks.forEach((t, k) => {
      assert.equal(tabFor(l, k), [1, 3, 3, 4, 4, 5, 5][k])
      assert.ok(t.why && t.prompt && t.essay && t.answer)
      assert.ok(!prompts.has(t.prompt), t.prompt)
      prompts.add(t.prompt)
      assert.deepEqual(review(t, t.answer), { issues: [], same: true, missing: [] })
    })
    const answers = Object.fromEntries(
      l.tasks.map((t, k) => [answerKey(l.id, k), { submitted: t.answer, draft: t.answer }]),
    )
    const p = restoreLearning({
      done: [],
      saved: [chapterKey(l.chapterIndex)],
      read: [l.id + '-0', l.id + '-2'],
      answers,
    })
    assert.deepEqual(p.done, [l.id])
    assert.deepEqual(p.saved, [chapterKey(l.chapterIndex)])
    assert.equal(lessonMeter(l, p).percent, 100)
    assert.equal(statsFor(h, p).complete, true)
    assert.deepEqual(milestones(p), stepMap[l.id])
  }
  assert.equal(prompts.size, 168)
})
test('Task 2 distinguishes opinion from data reports and flags common errors', () => {
  const t = essayLessons.at(-1).tasks.find((t) => t.report)
  const res = review(t, 'I believe music is important.')
  assert.equal(res.issues.length, 2)
  assert.match(res.issues.join(' '), /245.*250/)
  assert.doesNotMatch(res.issues.join(' '), /Task 1|Overall|dữ liệu|tổng quan/)
  assert.equal(
    review(t, 'Although people enjoy music, but they cannot afford concerts.').issues.length,
    3,
  )
  assert.ok(review(t, 'Many student need informations.').issues.some((i) => i.includes('students')))
  assert.ok(review(essayLessons[0].tasks[0], '150').issues.length)
})
test('Each timed paper matches course materials, supports locks and includes complete answers', () => {
  assert.equal(exams.length, 6)
  assert.equal(new Set(exams.map((e) => e.id)).size, 6)
  const types = new Set()
  for (const e of exams) {
    const [first, second] = e.tasks
    types.add(first.chart)
    assert.ok(first.chart && !second.chart)
    for (const t of e.tasks) {
      const l = lessons.find((l) => l.id === t.lesson)
      assert.ok(l.tasks.some((q) => q.report && q.answer === t.answer))
      assert.ok(countWords(t.answer) >= t.min)
      assert.ok(t.answer.split('\n\n').length >= 4)
    }
    assert.equal(allowed(e, 'both', [second.lesson]), false)
    assert.equal(allowed(e, 'first', [second.lesson]), true)
    assert.equal(allowed(e, 'second', [first.lesson]), true)
    assert.equal(allowed(e, 'second', [second.lesson]), false)
  }
  assert.equal(types.size, 6)
})
test('A timed draft survives a reload, ignores late edits, exports answers only and retains twenty attempts', () => {
  let log = { history: [] }
  const e = exams[0]
  for (let i = 0; i < 24; i++) {
    const format = Object.keys(formats)[i % 3]
    const start = 10000000 * i
    const a = startAttempt(e.id, format, start)
    assert.equal(remaining(a, start), [3600, 1200, 2400][i % 3])
    log = changeAttempt(
      { ...log, active: a },
      { text: ['report', 'essay'], notes: ['private', 'notes'] },
      start + 4500,
    )
    log = JSON.parse(JSON.stringify(log))
    assert.equal(remaining(log.active, a.deadline - 10), 1)
    log = changeAttempt(log, { text: ['late', 'late'] }, a.deadline + 100)
    assert.equal(log.active, undefined)
    const last = log.history[0]
    assert.equal(last.finished, a.deadline)
    assert.deepEqual(last.text, ['report', 'essay'])
    assert.doesNotMatch(exportText(last, e), /private|notes|late/)
    assert.equal(finish(log, a.deadline + 20), log)
  }
  assert.equal(log.history.length, 20)
  assert.equal(new Set(log.history.map((a) => a.id)).size, 20)
})
test('Future skills have separate activity links and deadlines only for timed activities', () => {
  for (const bank of skillBank) {
    const lesson = { id: 'a1', mode: 'lesson', questions: [{}, {}] }
    assert.equal(activityLink(bank, lesson), '#ky-nang/' + bank.id + '/a1')
    assert.deepEqual(begin(lesson, 0).answers, ['', ''])
    assert.equal(isComplete(begin(lesson, 0), 1e6), false)
    const exam = begin({ ...lesson, mode: 'exam', minutes: 10 }, 0)
    assert.equal(isComplete(exam, 599999), false)
    assert.equal(isComplete(exam, 600000), true)
  }
})
