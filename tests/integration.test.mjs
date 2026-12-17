import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  chapters,
  lessons,
  answerKey,
  readingKey,
  integratedTopics,
  taskCount,
} from '../src/course.ts'
import { guideFor } from '../src/book/guides.ts'
import { optionsFor, questionText, needsAnalysis } from '../src/book/program.ts'
import {
  canonicalLink,
  completed,
  paths,
  restoreLearning,
  tabLink,
  lessonMeter,
} from '../src/path.ts'
import { statsFor } from '../src/classroom.ts'
import { stepMap, milestones, meetingStep } from '../src/schedule.ts'

test('All former stand-alone topics are inside the 43 lessons with the correct chart, exercises and shared IDs', () => {
  assert.equal(chapters.length, 9)
  assert.equal(integratedTopics.size, 27)
  assert.equal(lessons.flatMap((l) => l.topics).length, 27)
  assert.equal(taskCount, 539)
  assert.equal(lessons.flatMap((l) => stepMap[l.id]).length, 738)
  let count = 0
  for (const topic of integratedTopics.values()) {
    const { sourceId, lessonId, offset, tab, chart } = topic
    const parent = lessons.find((l) => l.id === lessonId)
    const reading = paths[lessonId][tab],
      drill = paths[lessonId][tab + 1]
    assert.equal(reading.chart, chart)
    assert.equal(drill.chart, chart)
    assert.equal(guideFor(parent, tab).title, topic.title)
    assert.equal(readingKey(lessonId, tab), sourceId + '-0')
    assert.equal(canonicalLink('#hoc/' + sourceId), tabLink(lessonId, tab))
    assert.equal(canonicalLink('#hoc/' + sourceId + '/2'), tabLink(lessonId, tab + 1))
    assert.deepEqual(drill.range, [offset + 1, offset + topic.tasks.length])
    assert.ok(stepMap[lessonId].includes('r' + sourceId + '-0'))
    for (const [i, t] of topic.tasks.entries()) {
      count++
      const q = offset + i
      assert.equal(parent.tasks[q], t)
      assert.equal(questionText(lessonId, q, t), t.prompt)
      assert.deepEqual(optionsFor(lessonId, q), [])
      assert.equal(needsAnalysis(lessonId, q), false)
      assert.equal(answerKey(lessonId, q), sourceId + '-' + i)
      assert.ok(stepMap[lessonId].includes('q' + sourceId + '-' + i))
      assert.equal(canonicalLink('#tap/' + sourceId + '/' + (i + 1)), tabLink(lessonId, tab + 1, q))
    }
  }
  assert.equal(count, 51)
})

test('Existing work is counted once, carries over notes and bookmarks, and does not mark unseen topics as read', () => {
  const t = integratedTopics.get('14-1')
  const id = t.lessonId
  const l = lessons.find((l) => l.id === id)
  const p = restoreLearning({
    last: t.sourceId,
    done: [id, t.sourceId],
    saved: [13],
    notes: { [id]: 'Old', '14-1': 'My notes' },
    answers: { '14-1-0': { submitted: 'Text' } },
    cursor: { '14-1': '#tap/14-1/2' },
    question: { '14-1': 1 },
  })
  assert.equal(p.last, id)
  assert.equal(p.cursor[id], tabLink(id, t.tab + 1, t.offset + 1))
  assert.equal(p.question[id], t.offset + 1)
  assert.ok(p.saved.includes(l.chapterIndex))
  assert.match(p.notes[id], /Old[\s\S]*My notes/)
  assert.ok(completed(l, t.tab, p))
  assert.ok(!completed(l, t.tab + 2, p))
  assert.ok(!p.done.includes(id))
  assert.equal(statsFor({ lesson: id, tab: t.tab + 1, due: '' }, p).done, 1)
  assert.equal(lessonMeter(l, p).done, milestones(p).length)
  assert.deepEqual(restoreLearning(p), p)
  const before = new Set(stepMap[id].slice(0, stepMap[id].indexOf('q14-1-1')))
  assert.equal(
    meetingStep({ id: 'a' }, l, before),
    tabLink(id, t.tab + 1, t.offset + 1) + '/buoi/a',
  )
})
