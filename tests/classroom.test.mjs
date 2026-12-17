import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { reportLessons as lessons } from '../src/catalog.ts'
import { connect } from '../src/adminApi.ts'
import {
  assigned,
  assignmentLink,
  formatDue,
  setOpen,
  statsFor,
  validate,
} from '../src/classroom.ts'
import {
  isHomework,
  classTabs,
  completed,
  currentStep,
  indices,
  lessonMeter,
  nextLessonIn,
  paths,
  progressOf,
  reconcile,
  restoreLearning,
  resumeLink,
  tabLink,
} from '../src/path.ts'

const empty = { answers: {}, done: [], read: [] }
const classroom = validate(
  JSON.parse(readFileSync(new URL('../public/classroom.json', import.meta.url), 'utf8')),
)
const assignment = {
  id: 'test-01',
  lesson: '1-1',
  tab: 2,
  title: 'Ôn tập biểu đồ',
  instructions: 'Chọn đáp án',
  active: true,
  due: '2026-06-30',
}
const settings = { version: 1, closed: [], homework: [assignment] }

test('Every step and question opens directly with its stable answer key', () => {
  let tabs = 0,
    questions = 0
  for (const lesson of lessons) {
    const { id } = lesson
    const blocks = paths[id]
    for (const [tab, block] of blocks.entries()) {
      const url = tabLink(id, tab)
      const [page, key, number] = url.slice(1).split('/')
      assert.equal(key, id)
      assert.deepEqual(currentStep(lesson, page, number, empty), {
        tab,
        q: block.range ? block.range[0] - 1 : undefined,
      })
      assert.equal(
        resumeLink(lesson, { ...empty, cursor: { [id]: url } }),
        isHomework(block) ? '#hoc/' + id : url,
      )
      tabs++
      if (!block.range) continue
      for (const q of indices(block.range)) {
        const [route, key, number] = tabLink(id, tab, q).slice(1).split('/')
        assert.equal(key, id)
        assert.deepEqual(currentStep(lesson, route, number, empty), { tab, q })
        questions++
      }
    }
    assert.equal(
      resumeLink(lesson, { ...empty, cursor: { [id]: 'https://example.com/' } }),
      '#hoc/' + id,
    )
    assert.equal(
      currentStep(lesson, 'tap', '999', empty).q,
      blocks[classTabs(id).find((i) => blocks[i].range)].range[0] - 1,
    )
  }
  assert.equal(tabs, 331)
  assert.equal(questions, 625)
})

test('Theory steps and submitted questions count once. Drafts, retries and older progress are preserved', () => {
  const l = lessons[0]
  const p = { ...empty, read: ['1-1-0', '1-1-0'], answers: { '1-1-0': { draft: 'table' } } }
  assert.deepEqual(lessonMeter(l, p), { done: 1, total: 13, percent: 7 })
  assert.ok(progressOf(lessons, p) > 0)
  const answers = Object.fromEntries(
    l.tasks.map((t, q) => ['1-1-' + q, { draft: t.answer, submitted: t.answer }]),
  )
  const restored = restoreLearning({ done: [l.id], answers })
  const done = reconcile({ ...p, answers, read: ['1-1-0', '1-1-1', '1-1-3'] })
  assert.deepEqual(restored, done)
  assert.equal(lessonMeter(l, done).percent, 100)
  assert.equal(progressOf([l], done), 100)
  assert.equal(nextLessonIn(lessons, done), lessons[1])
  const retry = reconcile({ ...done, answers: { ...answers, '1-1-0': { draft: 'retry' } } })
  assert.deepEqual(retry.done, [])
  assert.equal(lessonMeter(l, retry).done, 12)
  assert.ok(completed(l, 0, retry))
  assert.ok(!completed(l, 2, retry))
  assert.equal(nextLessonIn(lessons, { ...retry, last: '2-2' }).id, '2-2')
})

test('Group and single lesson switches, homework visibility and validation', () => {
  assert.equal(classroom.version, 1)
  const shut = setOpen(settings, ['1-1', '1-2', '1-1'], false)
  assert.deepEqual(shut.closed, ['1-1', '1-2'])
  assert.deepEqual(assigned(shut), [])
  assert.deepEqual(assigned(setOpen(shut, ['1-1'], true)), [assignment])
  assert.deepEqual(assigned({ ...settings, homework: [{ ...assignment, active: false }] }), [])
  assert.deepEqual(
    validate({
      ...settings,
      answers: { student: 'private' },
      homework: [{ ...assignment, secret: 'private' }],
    }),
    settings,
  )
  assert.throws(() => validate({ ...settings, closed: ['0-0'] }))
  assert.throws(() => validate({ ...settings, homework: [assignment, assignment] }))
  for (const patch of [
    { id: '/' },
    { lesson: 'toString' },
    { tab: 0 },
    { tab: 7 },
    { due: '2025-02-29' },
    { title: ' ' },
    { active: 'true' },
  ]) {
    assert.throws(() => validate({ ...settings, homework: [{ ...assignment, ...patch }] }))
  }
})

test('Homework resumes at the next unsubmitted question and respects midnight in Vietnam', (t) => {
  const clock = t.mock.method(Date, 'now', () => Date.parse('2026-06-30T16:59:59Z'))
  const p = { ...empty, answers: { '1-1-0': { submitted: 'test' } } }
  const stats = statsFor(assignment, p)
  assert.deepEqual(stats, { done: 1, total: 6, complete: false, question: 1, late: false })
  assert.equal(assignmentLink(assignment, stats.question), '#homework/1-1/2/hw/test-01')
  assert.equal(formatDue(assignment.due), '30/06/2026')
  clock.mock.mockImplementation(() => Date.parse('2026-06-30T17:00:00Z'))
  assert.equal(statsFor(assignment, p).late, true)
  assert.equal(statsFor({ ...assignment, due: '' }, p).late, false)
})

test('GitHub adapter sends only class settings and the current revision. Stale writes stop', async (t) => {
  const encode = (data) => Buffer.from(JSON.stringify(data)).toString('base64')
  let writeCount = 0
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.equal(options.headers.Authorization, 'Bearer test-only')
    assert.equal(options.redirect, 'error')
    if (url === 'https://api.github.com/repositories/1496072567')
      return Response.json({
        id: 1496072567,
        full_name: 'thanh990522/master-ielts',
        permissions: { push: true },
      })
    assert.ok(url.startsWith('https://api.github.com/repos/thanh990522/master-ielts/'))
    if (options.method === 'PUT') {
      writeCount++
      assert.ok(url.endsWith('/contents/classroom.json'))
      const body = JSON.parse(options.body)
      assert.equal(body.branch, 'gh-pages')
      assert.equal(body.sha, 'rev1')
      assert.deepEqual(JSON.parse(Buffer.from(body.content, 'base64')), settings)
      return writeCount === 1
        ? Response.json({ content: { sha: 'rev2' } })
        : new Response(null, { status: 409 })
    }
    if (url.endsWith('classroom.json?ref=gh-pages'))
      return Response.json({ content: encode(settings), sha: 'rev1' })
    return Response.json({ permissions: { push: true } })
  })
  const session = await connect('test-only')
  assert.deepEqual(session.data, settings)
  assert.ok(!JSON.stringify(session).includes('test-only'))
  assert.equal(await session.publish({ ...settings, token: 'private' }, session.sha), 'rev2')
  await assert.rejects(session.publish(settings, session.sha), /thay đổi/)
  assert.equal(writeCount, 2)
})
test('No publishing session without write access', async (t) => {
  const fake = t.mock.method(globalThis, 'fetch', async () =>
    Response.json({ permissions: { push: false } }),
  )
  await assert.rejects(connect('test-only'), /quyền ghi/)
  assert.equal(fake.mock.callCount(), 1)
})

test('A mismatched repository cannot receive class settings after a rename', async (t) => {
  const fake = t.mock.method(globalThis, 'fetch', async () =>
    Response.json({ id: 123, full_name: 'thanh990522/other', permissions: { push: true } }),
  )
  await assert.rejects(connect('test-only'), /xác minh/)
  assert.equal(fake.mock.callCount(), 1)
})
