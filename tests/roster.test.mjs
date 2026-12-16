import { test } from 'node:test'
import assert from 'node:assert/strict'
import { fixture } from './sheets-fixture.mjs'
import { lessons } from '../src/course.ts'
import { validate } from '../src/classroom.ts'
import { allSteps, defaultPlan, planOf, milestones, tally, meetingStep } from '../src/schedule.ts'
import {
  teacher,
  credentials,
  sync,
  createReport,
  importReport,
  deploymentId,
  parseInvite,
} from '../src/tracking.ts'
const blank = { version: 1, closed: [], homework: [] }
const deployment = 'AKfycbxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx'
const url = 'https://script.google.com/macros/s/' + deployment + '/exec'
test('Schedules keep original order, count each step once and never serialize the roster', () => {
  assert.deepEqual(
    planOf(blank).flatMap((m) => m.lessons),
    lessons.filter((l) => l.pages).map((l) => l.id),
  )
  assert.equal(defaultPlan.length, 14)
  const date = '2030-04-08'
  const meeting = { ...defaultPlan[0], date }
  const input = {
    ...blank,
    schedule: [{ ...meeting, invite: 'private', email: 'private' }],
    students: ['private'],
    adminKey: 'private',
  }
  assert.deepEqual(validate(input), { ...blank, schedule: [meeting] })
  for (const schedule of [
    [meeting, meeting],
    [meeting, { ...meeting, id: 'other' }],
    ...[
      { date: '2026-02-31' },
      { lessons: [] },
      { title: 'a@b.c' },
      { lessons: ['constructor'] },
      { id: 'a/b' },
    ].map((patch) => [{ ...meeting, ...patch }]),
  ])
    assert.throws(() => validate({ ...input, schedule }))
  const p = {
    done: [],
    read: ['1-1-0', '1-1-0'],
    answers: {
      '1-1-0': { draft: 'private' },
      '1-1-1': { previous: 'submitted before retry' },
      '1-1-2': { submitted: 'private' },
    },
  }
  assert.equal(meetingStep(meeting, lessons[0], new Set(milestones(p))), '#hoc/1-1/2/buoi/b1-1')
  assert.equal(
    meetingStep(meeting, lessons[0], new Set(['r1-1-0', 'r1-1-1', 'q1-1-0'])),
    '#tap/1-1/2/buoi/b1-1',
  )
  const steps = milestones(p)
  assert.deepEqual(steps, ['r1-1-0', 'q1-1-1', 'q1-1-2'])
  assert.deepEqual(tally(meeting.lessons, new Set(steps)), {
    count: 3,
    total: 15,
    theory: 5,
    read: 1,
    questions: 10,
    submitted: 2,
    percent: 20,
  })
  assert.equal(
    tally(
      defaultPlan.flatMap((m) => m.lessons),
      allSteps,
    ).total,
    480,
  )
  assert.equal(allSteps.size, 480)
})
test('Only accept Apps Script deployments and private invitation fragments', () => {
  for (const s of [
    url + '/dev',
    url.replace('google.com', 'example.com'),
    url + '?x=1',
    url.replace('https', 'http'),
    '',
  ])
    assert.throws(() => deploymentId(s))
  assert.equal(deploymentId(url), deployment)
  assert.equal(parseInvite('#buoi-hoc/moi/bad'), null)
  const { post, props } = fixture()
  const [s] = post({ action: 'add', key: props.get('HCT_ADMIN'), email: 'a@example.com' }).students
  const fragment = '#buoi-hoc/moi/' + [deployment, s.id, s.invite].join('/')
  assert.deepEqual(parseInvite(fragment), { deployment, id: s.id, invite: s.invite })
  assert.equal(parseInvite(fragment + '/more'), null)
})
test('Apps Script initializes once, rejects unauthenticated reads, email duplicates and spreadsheet formulas', () => {
  const { post, props, ctx, steps, rows } = fixture()
  assert.deepEqual([...steps].sort(), [...allSteps].sort())
  const key = props.get('HCT_ADMIN')
  ctx.setupHCT()
  assert.equal(props.get('HCT_ADMIN'), key)
  assert.equal(rows.length, 1)
  for (const action of ['list', 'add', 'remove', 'edit', 'rotate', 'sync', 'other'])
    assert.deepEqual(post({ action }), { error: 'denied' })
  for (const email of ['invalid', '=foo@bar.org', '+name@bar.org', 'a@b.t\n=10'])
    assert.deepEqual(post({ action: 'add', email, key }), { error: 'invalid' })
  const data = { action: 'add', key, email: '  An@example.org  ' }
  assert.deepEqual(post({ ...data, name: ' =1+1' }), { error: 'invalid' })
  assert.equal(post(data).students[0].email, 'an@example.org')
  assert.deepEqual(post({ ...data, email: 'an@example.org' }), { error: 'duplicate' })
  assert.equal(rows.length, 2)
  ctx.rotateHCT()
  assert.deepEqual(post({ action: 'list', key }), { error: 'denied' })
})
test('Distinct learners, multi-device merge, private reports, changed links and account deletion', async (t) => {
  const { post, props } = fixture()
  const key = props.get('HCT_ADMIN')
  t.mock.method(globalThis, 'fetch', async (address, options) => {
    assert.equal(address, url)
    assert.equal(options.credentials, 'omit')
    const body = JSON.parse(options.body)
    if (body.action === 'sync')
      assert.deepEqual(Object.keys(body).sort(), ['action', 'id', 'proof', 'steps'])
    return Response.json(post(body))
  })
  const run = teacher(deployment, key)
  await run({ action: 'add', name: 'Lan', email: 'lan@example.org' })
  const [a, b] = await run({ action: 'add', name: 'Minh', email: 'minh@example.org' })
  const invite = { ...a, deployment }
  const me = await credentials(invite, ' LAN@example.org ')
  await assert.rejects(sync(await credentials(invite, b.email), []), /Email/)
  await assert.rejects(sync({ ...me, id: b.id }, []), /Email/)
  assert.deepEqual(post({ action: 'list', key: me.proof }), { error: 'denied' })
  assert.deepEqual(post({ ...me, action: 'sync', steps: ['r99-1-0'] }), { error: 'steps' })
  const result = post({ ...me, action: 'sync', steps: [] })
  assert.deepEqual(Object.keys(result).sort(), ['steps', 'updated'])
  await sync(me, ['r1-1-0'])
  assert.deepEqual(await sync(me, ['q1-1-0', 'q1-1-0']), ['r1-1-0', 'q1-1-0'])
  assert.deepEqual(await sync(me, []), ['r1-1-0', 'q1-1-0'])
  const report = await createReport(me, ['r1-1-1'])
  assert.ok(!report.includes(me.proof) && !report.includes(a.email))
  await assert.rejects(importReport(deployment, [a], report.replace('r1-1-1', 'q1-1-1')), /bị sửa/)
  assert.equal(await importReport(deployment, [a], report), a.email)
  const [first, second] = await run({ action: 'list' })
  assert.equal(first.steps.length, 3)
  assert.ok(first.updated && first.joined)
  assert.deepEqual(second.steps, [])
  assert.equal(second.joined, '')
  const [changed] = await run({ action: 'rotate', id: a.id })
  assert.equal(changed.steps.length, 3)
  await assert.rejects(sync(me, []), /Email/)
  const refreshed = await credentials({ ...changed, deployment }, a.email)
  assert.equal((await sync(refreshed, [])).length, 3)
  const [edited] = await run({ action: 'edit', id: a.id, name: 'An', email: 'an@example.org' })
  assert.equal(edited.steps.length, 3)
  await assert.rejects(sync(refreshed, []), /Email/)
  const after = await run({ action: 'remove', id: a.id })
  assert.deepEqual(after, [second])
  await assert.rejects(sync(await credentials({ ...edited, deployment }, edited.email), []), /Email/)
})
