import { test } from 'node:test'
import assert from 'node:assert/strict'
import { lessons, answerKey, readingKey, essayLessons } from '../src/catalog.ts'
import {
  classSlides,
  slideTabs,
  classTabs,
  batchesFor,
  paths,
  indices,
  homeworkTabs,
  isHomework,
  canonicalLink,
  lessonMeter,
  tabLink,
  restoreLearning,
  resumeLink,
  currentStep,
  reconcile,
  homeworkLink,
  classQuestionCount,
} from '../src/path.ts'
import { homeSets, assignmentLink, resolveHomework, statsFor } from '../src/classroom.ts'
import {
  tally,
  homeworkTally,
  milestones,
  meetingStep,
  defaultPlan,
  allSteps,
} from '../src/schedule.ts'
import { activityKey, activityQuestions, skillBank, skillHomework } from '../src/skillBank.ts'
import { questionFigure } from '../src/book/program.ts'

const school = { closed: [], homework: [], version: 1 }
const empty = { answers: {}, done: [], read: [] }
const sets = homeSets(school)
test('Class slides cover every non-homework task exactly once, including the paired quick checks', () => {
  let questions = 0
  for (const l of lessons) {
    const all = paths[l.id],
      slides = classSlides[l.id]
    assert.equal(slides[0].tab, 0, l.id)
    assert.equal(all[slides.at(-1).drill].workshop, 'practice')
    assert.deepEqual(
      classTabs(l.id).sort((a, b) => a - b),
      all.flatMap((b, i) => (isHomework(b) ? [] : [i])),
    )
    for (const slide of slides) {
      assert.ok(slideTabs(slide).includes(slide.tab))
      if (slide.guide !== undefined) assert.ok(!all[slide.guide].range)
      if (slide.drill === undefined) continue
      const b = all[slide.drill],
        batches = batchesFor(l, slide.drill)
      assert.ok(!isHomework(b))
      assert.deepEqual(batches.flat(), indices(b.range))
      if (b.grammarBefore !== undefined) assert.equal(batches.length, 1)
      for (const batch of batches) {
        assert.ok(batch.length >= 1 && batch.length <= 4)
        const visuals = new Set()
        for (const i of batch) {
          const t = l.tasks[i],
            picture = questionFigure(l, b, i)
          if (t.report || t.paragraph) assert.equal(batch.length, 1)
          visuals.add(JSON.stringify([picture.reference ?? picture.figure, t.chart ?? b.chart]))
          assert.equal(canonicalLink(tabLink(l.id, slide.drill, i)), tabLink(l.id, slide.drill, i))
          questions++
        }
        assert.equal(visuals.size, 1)
      }
    }
  }
  assert.equal(questions, 638)
  for (const l of essayLessons) {
    assert.deepEqual(classSlides[l.id].map(slideTabs), [[0, 1], [5], [2, 3]])
    assert.equal(classQuestionCount(l), 5)
  }
})
test('Completing class reaches 100% without homework. Home-only progress cannot skip class', () => {
  assert.equal(sets.length, 73)
  const allKeys = new Set()
  for (const l of lessons) {
    const id = l.id
    const read = classTabs(id)
      .filter((t) => !paths[id][t].range)
      .map((t) => readingKey(id, t))
    const answersFor = (which) =>
      Object.fromEntries(
        which.flatMap((t) => {
          const b = paths[id][t]
          return b.range
            ? indices(b.range).map((n) => [answerKey(id, n), { submitted: l.tasks[n].answer }])
            : []
        }),
      )
    const lesson = reconcile({ ...empty, read, answers: answersFor(classTabs(id)) })
    const home = reconcile({ ...empty, answers: answersFor(homeworkTabs(id)) })
    const homeDone = new Set(milestones(home)),
      classDone = new Set(milestones(lesson))
    for (const key of [...homeDone, ...classDone]) {
      assert.ok(!allKeys.has(key))
      allKeys.add(key)
    }
    assert.deepEqual(lesson.done, [id])
    assert.equal(lessonMeter(l, lesson).percent, 100)
    assert.equal(lessonMeter(l, home).percent, 0)
    assert.deepEqual(home.done, [])
    assert.equal(tally([id], classDone).percent, 100)
    assert.equal(tally([id], homeDone).percent, 0)
    assert.equal(homeworkTally(l, classDone).submitted, 0)
    assert.equal(homeworkTally(l, homeDone).submitted, homeDone.size)
    const meeting = defaultPlan.find((m) => m.lessons.includes(id))
    assert.equal(meetingStep(meeting, l, classDone), '#hoc/' + id + '/1/buoi/' + meeting.id)
    for (const { h } of sets.filter((s) => s.l === l)) {
      assert.equal(statsFor(h, lesson).done, 0)
      assert.equal(statsFor(h, home).complete, true)
    }
  }
  assert.deepEqual(allKeys, allSteps)
})
test('Legacy homework bookmarks and assigned questions open only in Homework, including the six book sets', () => {
  let count = 0
  for (const { l, h } of sets) {
    const { id } = l
    const list = indices(paths[id][h.tab].range)
    assert.equal(canonicalLink(tabLink(id, h.tab)), homeworkLink(id, list[0]))
    for (const q of list) {
      count++
      const link = tabLink(id, h.tab, q)
      assert.equal(canonicalLink(link), homeworkLink(id, q))
      assert.deepEqual(resolveHomework(school, id, q), h)
      assert.equal(resolveHomework({ ...school, closed: [id] }, id, q), undefined)
      const prev = restoreLearning({ ...empty, question: { [id]: q }, cursor: { [id]: link } })
      assert.equal(resumeLink(l, prev), '#hoc/' + id)
      assert.ok(classTabs(id).includes(currentStep(l, 'tap', undefined, prev).tab))
    }
  }
  assert.equal(count, 155)
  const custom = { ...sets[0].h, id: 'custom', tab: 2 }
  const data = { ...school, homework: [custom] }
  assert.equal(canonicalLink('#tap/1-1/2/hw/custom'), assignmentLink(custom, 1))
  assert.equal(resolveHomework(data, '1-1', 1, 'custom'), custom)
  assert.equal(resolveHomework(data, '1-1', 1), undefined)
  assert.equal(resolveHomework(data, '1-1', 6, 'custom'), undefined)
  assert.equal(
    resolveHomework({ ...data, homework: [{ ...custom, active: false }] }, '1-1', 1, 'custom'),
    undefined,
  )
})
test('Future skill homework has separate answers, URL and material and never leaks into a lesson or exam', () => {
  const question = { prompt: 'Lesson prompt', answer: 'a', why: 'ok' }
  const homework = {
    title: 'At home',
    material: { kind: 'passage', text: 'Later' },
    questions: [{ ...question, prompt: 'Home prompt' }],
  }
  const fixture = { id: 'sample', mode: 'lesson', questions: [question], homework }
  for (const bank of skillBank) {
    const [set] = skillHomework([
      { ...bank, activities: [fixture, { ...fixture, id: 'exam', mode: 'exam' }] },
    ])
    assert.deepEqual(activityQuestions(fixture), [question])
    assert.deepEqual(activityQuestions(set.activity), homework.questions)
    assert.equal(set.link, '#homework/' + bank.id + '/sample')
    assert.notEqual(activityKey(bank, set.activity), activityKey(bank, fixture))
    assert.deepEqual(skillHomework([{ ...bank, activities: [{ ...fixture, mode: 'exam' }] }]), [])
  }
})
