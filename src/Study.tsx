import { useState, useEffect, useRef } from 'react'
import {
  ArrowLeft,
  SquareFunction,
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  CircleCheck,
  NotebookPen,
  PencilLine,
  X,
  LockKeyhole,
  ArrowUpRight,
  ClipboardList,
  Layers,
  ChevronDown,
  ChevronLeft,
  Trophy,
} from 'lucide-react'
import {
  chapterLink,
  essayLessons,
  reportLessons,
  answerKey,
  readingKey,
  lessons,
  chapters,
  twoDigits,
  type CourseLesson,
} from './catalog'
import { recordDay, type Store } from './progress'
import { bookUnit, units } from './book/blocks'
import { Parts } from './book/Parts'
import { questionFigure } from './book/program'
import { GrammarPanel } from './grammar/GrammarPanel'
import { Practice, TeachingPrompt } from './Practice'
import {
  GuideHeading,
  LessonGuide,
  Gallery,
  Sheet,
  Reminder,
  Reference,
  ReadingPassage,
} from './book/Guide'
import { guideFor } from './book/guides'
import { PresentButton, useSlideKeys, type Presentation } from './Presentation'
import {
  paths,
  tabOrder,
  currentStep,
  completed,
  indices,
  lessonMeter,
  tabLink,
  resumeLink,
} from './path'
import { members, meetingLink, planOf, type Meeting } from './schedule'
import { useSchool } from './school'
import { assignmentLink, formatDue, lessonHomework, statsFor, type Assignment } from './classroom'
import { DownloadAnswers } from './Homework'
import { reviewReason } from './attempts'

function endOf(id: string, index: number) {
  const last = paths[id][index].range?.[1]
  return tabLink(id, index, last === undefined ? undefined : last - 1)
}

export function ClosedLesson() {
  return (
    <div className="panel empty locked-panel">
      <LockKeyhole />
      <h2>Bài học đang đóng</h2>
      <p>Tiến độ đã lưu sẽ được giữ nguyên khi bài mở lại.</p>
      <a className="primary" href="#tong-quan">
        Xem lộ trình <ArrowRight />
      </a>
    </div>
  )
}

function Syllabus({ lesson, store }: { lesson: CourseLesson; store: Store }) {
  const { closed } = useSchool()
  const { chapterIndex, id } = lesson
  const unit = units[bookUnit(chapterIndex)]
  const list = lesson.essayGuides
    ? [...new Set(essayLessons.map((l) => l.chapterIndex + 1))]
    : (unit?.chapters ?? [chapterIndex + 1])
  return (
    <aside className="syllabus-hct">
      <div className="syllabus-heading">
        <Layers />{' '}
        {lesson.essayGuides ? 'Writing Task 2' : unit ? 'Nội dung chuyên đề' : 'Cùng chương'}
      </div>
      {list.map((n) => (
        <details key={n} open={n === chapterIndex + 1}>
          <summary>
            {chapters[n - 1].title}
            <ChevronDown />
          </summary>
          {lessons
            .filter((l) => l.chapterIndex === n - 1)
            .map((l) => {
              const locked = closed.includes(l.id),
                meter = lessonMeter(l, store.progress)
              return (
                <a
                  key={l.id}
                  aria-current={l.id === id ? 'page' : undefined}
                  href={locked ? undefined : resumeLink(l, store.progress)}
                  aria-disabled={locked}
                >
                  <span>{l.lessonLabel}</span>
                  {locked ? <LockKeyhole /> : meter.done === meter.total ? <CircleCheck /> : null}
                  <div>
                    {l.title}
                    {meter.done > 0 && meter.done < meter.total && (
                      <progress value={meter.done} max={meter.total} />
                    )}
                  </div>
                </a>
              )
            })}
        </details>
      ))}
    </aside>
  )
}

export default function Study({
  lesson,
  route,
  option,
  store,
  assignment,
  meeting,
  mode,
}: {
  mode: Presentation
  lesson: CourseLesson
  route: string
  option?: string
  store: Store
  meeting?: Meeting
  assignment?: Assignment
}) {
  const school = useSchool()
  const { closed } = school
  const essay = !!lesson.essayGuides
  const order: CourseLesson[] = meeting ? members(meeting) : essay ? essayLessons : reportLessons
  const suffix = meeting ? '/buoi/' + meeting.id : ''
  const first = (key: string) => '#hoc/' + key + (meeting ? '/1' + suffix : '')
  const homeLabel = meeting ? 'Về lớp học' : 'Về tổng quan'
  const { progress, update } = store
  const { id, chapterIndex, tasks } = lesson
  const unitIndex = bookUnit(chapterIndex)
  const unit = units[unitIndex]
  const blocks = paths[id]
  const { tab, q } = currentStep(lesson, route, option, progress)
  const sequence = tabOrder(id)
  const step = sequence.indexOf(tab)
  const block = blocks[tab]
  const grammar = block.grammarBefore !== undefined ? lesson.grammar : undefined
  const prior = sequence[step - 1]
  const next = sequence[step + 1]
  const { range } = block
  const [outline, showOutline] = useState(false)
  const { presenting } = mode
  const nameOf = (i: number) => guideFor(lesson, i)?.title ?? blocks[i].title
  const [showNote, setShowNote] = useState(option === 'ghi-chu')
  const tabs = useRef<HTMLElement>(null)
  const [arrows, setArrows] = useState({ left: false, right: false })
  const slide = (direction: number) =>
    tabs.current?.scrollBy({
      left: direction * tabs.current.clientWidth * 0.8,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  useEffect(() => {
    const nav = tabs.current!
    function measure() {
      const left = nav.scrollLeft > 2,
        right = nav.scrollWidth - nav.clientWidth - nav.scrollLeft > 2
      setArrows((current) =>
        current.left === left && current.right === right ? current : { left, right },
      )
    }
    const observer = new ResizeObserver(measure)
    observer.observe(nav)
    nav.addEventListener('scroll', measure)
    return () => {
      observer.disconnect()
      nav.removeEventListener('scroll', measure)
    }
  }, [])
  const position = order.indexOf(lesson)
  const prevLesson = order
    .slice(0, position)
    .reverse()
    .find((l) => !closed.includes(l.id))
  const nextLesson = order.slice(position + 1).find((l) => !closed.includes(l.id))
  const meter = lessonMeter(lesson, progress)
  const done = meter.done === meter.total
  const firstMissing = sequence.find((i) => !completed(lesson, i, progress)) ?? -1
  const pathHome = meeting
    ? meetingLink(meeting)
    : essay
      ? '#task-2'
      : unit
        ? '#bai/' + (unitIndex + 1)
        : chapterLink(chapterIndex)
  const activeQ = range && q !== undefined ? q : undefined
  const numbers = range ? indices(range) : []
  const inHomework = assignment?.tab === tab ? assignment : undefined
  const personalSet =
    block.workshop === 'homework' && !inHomework && !presenting
      ? lessonHomework(school).find(({ l }) => l.id === id)?.h
      : undefined
  const download = inHomework ?? personalSet
  const work = download && statsFor(download, progress)
  const linkQ = (n: number) =>
    inHomework ? assignmentLink(inHomework, n) : tabLink(id, tab, n) + suffix
  const hrefFor = (i: number) => {
    const r = blocks[i].range
    const n = r ? indices(r).find((k) => !progress.answers[answerKey(id, k)]?.submitted) : undefined
    return tabLink(id, i, n) + suffix
  }
  const picture = activeQ !== undefined ? questionFigure(lesson, block, activeQ) : {}
  const chartName = picture.reference || picture.figure
  const directions = block.parts.filter((p) => typeof p === 'string' || p.kind !== 'figure')
  const activeChart = activeQ === undefined ? undefined : (tasks[activeQ].chart ?? block.chart)
  const illustrated = !!chartName || !!activeChart
  const labelFor = (b: typeof block) =>
    b.grammarBefore !== undefined
      ? 'Ngữ pháp'
      : b.workshop === 'homework'
        ? 'Homework'
        : b.workshop
          ? 'Vận dụng'
          : b.range
            ? 'Luyện tập'
            : 'Lý thuyết'
  const intro = directions.filter((p) => typeof p === 'string')
  const aids = directions.filter((p) => typeof p !== 'string')
  const split = !!grammar || !!block.workshop || illustrated || aids.length > 0
  const notes = directions
  const before =
    activeQ !== undefined && activeQ > numbers[0]
      ? linkQ(activeQ - 1)
      : inHomework
        ? '#homework'
        : step > 0
          ? endOf(id, prior) + suffix
          : prevLesson
            ? first(prevLesson.id)
            : pathHome
  const moreQuestions = activeQ !== undefined && activeQ < numbers.at(-1)!
  const lastTab = step === blocks.length - 1
  const finishLink = nextLesson ? first(nextLesson.id) : meeting ? pathHome : '#tong-quan'
  const remaining =
    firstMissing !== -1 &&
    !(
      firstMissing === tab &&
      !range &&
      blocks.every((_, i) => i === tab || completed(lesson, i, progress))
    )
  const target = moreQuestions
    ? linkQ(activeQ! + 1)
    : inHomework
      ? '#homework'
      : !lastTab
        ? hrefFor(next)
        : remaining
          ? hrefFor(firstMissing)
          : finishLink
  const focusAnswer =
    activeQ !== undefined &&
    lastTab &&
    !moreQuestions &&
    !inHomework &&
    firstMissing === tab &&
    numbers.find((k) => !progress.answers[answerKey(id, k)]?.submitted) === q
  const action = focusAnswer
    ? 'Nhập đáp án'
    : moreQuestions
      ? 'Câu tiếp theo'
      : inHomework
        ? 'Về Homework'
        : !lastTab
          ? grammar
            ? 'Áp dụng ngay'
            : blocks[next].grammarBefore !== undefined
              ? 'Luyện ngữ pháp'
              : 'Mục tiếp theo'
          : remaining
            ? 'Học phần còn lại'
            : done
              ? nextLesson
                ? 'Bài tiếp theo'
                : homeLabel
              : 'Hoàn thành bài'
  const markRead = () => {
    if (!range && !completed(lesson, tab, progress))
      update({
        read: [...(progress.read || []), readingKey(id, tab)],
        dates: recordDay(progress.dates),
      })
  }
  const jump = () => {
    markRead()
    if (focusAnswer) {
      document
        .querySelector<HTMLElement>('.practice input[type=text],.practice textarea[lang=en]')
        ?.focus()
    } else location.hash = target
  }
  const forwardSlide = moreQuestions
    ? linkQ(activeQ! + 1)
    : inHomework
      ? '#homework'
      : !lastTab
        ? tabLink(id, next) + suffix
        : finishLink
  const backSlide =
    !inHomework && tab === 0 && prevLesson
      ? endOf(prevLesson.id, tabOrder(prevLesson.id).at(-1)!) + suffix
      : before
  useSlideKeys(presenting, backSlide, forwardSlide)
  const previousQuestion = useRef(q)
  useEffect(() => {
    if (previousQuestion.current !== q) {
      document.querySelectorAll('.drill-left, .drill-right').forEach((panel) => {
        panel.scrollTop = 0
      })
      if (!presenting) document.querySelector('.workbook')?.scrollIntoView({ block: 'start' })
      previousQuestion.current = q
    }
    const cursor = tabLink(id, tab, q)
    update({
      last: id,
      cursor: { ...progress.cursor, [id]: cursor },
      ...(q !== undefined ? { question: { ...progress.question, [id]: q } } : {}),
    })
    const node = tabs.current?.querySelector<HTMLElement>('[aria-current="step"]')
    if (node && tabs.current)
      tabs.current.scrollLeft = node.offsetLeft - (tabs.current.clientWidth - node.offsetWidth) / 2
  }, [id, tab, q])
  return (
    <div className={'guided hct-study studio' + (essay ? ' essay-study' : '')}>
      {presenting && (
        <div className="show-bar">
          <img src="./logo.svg" alt="IELTS with HCT" />
          <div className="show-title">
            <small>{unit?.name ?? lesson.chapter.title}</small>
            <label>
              <span>{lesson.numberedTitle}</span>
              <ChevronDown />
              <select
                aria-label="Chọn bài trình chiếu"
                value={id}
                onChange={(e) => {
                  location.hash = meeting?.lessons.includes(e.target.value)
                    ? first(e.target.value)
                    : '#hoc/' + e.target.value
                }}
              >
                {chapters.map((ch, i) => (
                  <optgroup key={i} label={ch.title}>
                    {lessons
                      .filter((l) => l.chapterIndex === i)
                      .map((l) => (
                        <option key={l.id} disabled={closed.includes(l.id)} value={l.id}>
                          {l.numberedTitle}
                        </option>
                      ))}
                  </optgroup>
                ))}
              </select>
            </label>
          </div>
          <label className="show-section">
            Mục {step + 1}/{blocks.length} <ChevronDown />
            <select
              aria-label="Chọn mục trình chiếu"
              value={tab}
              onChange={(e) => {
                location.hash = tabLink(id, +e.target.value) + suffix
              }}
            >
              {sequence.map((i, k) => (
                <option key={i} value={i}>
                  {k + 1}. {nameOf(i)}
                </option>
              ))}
            </select>
          </label>
          <PresentButton mode={mode} />
          <progress max={blocks.length} value={step + 1} aria-label="Vị trí trong bài" />
        </div>
      )}
      <div className="between-row lesson-tools">
        <div className="lesson-crumb">
          <a href={pathHome} className="text">
            <ArrowLeft />
            {meeting
              ? 'Buổi ' + twoDigits(planOf(school).indexOf(meeting) + 1)
              : essay
                ? 'Writing Task 2'
                : 'Chuyên đề ' + twoDigits(unitIndex + 1)}
          </a>
          <ChevronRight />
          <a href={chapterLink(chapterIndex)}>{lesson.chapter.title}</a>
        </div>
        <div className="studio-tools">
          <button className="text" onClick={() => showOutline(true)}>
            <Layers />
            Mục lục
          </button>
          <button className="text" onClick={() => setShowNote(!showNote)} aria-expanded={showNote}>
            <NotebookPen />
            Ghi chú của tôi
          </button>
          <a className="text jump-homework" href={hrefFor(sequence.at(-1)!)}>
            <ClipboardList />
            Homework
          </a>
          {!presenting && <PresentButton mode={mode} />}
        </div>
      </div>
      <div className="lesson-banner">
        <div className="book-caption">
          <strong>{lesson.lessonLabel}</strong> ·{' '}
          {essay ? 'Task 2 · ' + lesson.chapter.title : (unit?.en ?? lesson.chapter.title)}
        </div>
        <h1>{lesson.title}</h1>
        <div className="path-label">
          <span>
            {done ? <CircleCheck /> : <Layers />}
            {meter.done}/{meter.total} bước
          </span>
          <b>{meter.percent}%</b>
        </div>
        <progress
          className="path-progress"
          aria-label="Tiến độ bài học"
          max={meter.total}
          value={meter.done}
        />
        <div
          className="art lesson-emblem"
          style={{
            backgroundPosition:
              (chapterIndex % 3) * 50 + '% ' + Math.floor((chapterIndex % 9) / 3) * 50 + '%',
          }}
        />
      </div>
      {outline && !presenting && (
        <Sheet title="Mục lục" close={() => showOutline(false)}>
          <div
            onClick={(e) => {
              if ((e.target as Element).closest('a[href]')) showOutline(false)
            }}
          >
            <Syllabus lesson={lesson} store={store} />
          </div>
        </Sheet>
      )}
      {showNote && !presenting && (
        <div className="panel notes">
          <div className="between-row">
            <b>Ghi chú của bạn</b>
            <button className="icon" title="Đóng ghi chú" onClick={() => setShowNote(false)}>
              <X />
            </button>
          </div>
          <textarea
            autoFocus
            rows={4}
            maxLength={6000}
            placeholder="Ghi lại cấu trúc hay hoặc những lỗi cần nhớ…"
            value={progress.notes[id] || ''}
            onChange={(e) => update({ notes: { ...progress.notes, [id]: e.target.value } })}
          />
          <small>
            {store.failed ? 'Không thể lưu trên thiết bị này' : 'Tự động lưu trên trình duyệt này'}
          </small>
        </div>
      )}

      <div className="reader-grid">
        <div className="reading-path">
          <div className="tab-strip">
            {arrows.left && (
              <button
                className="slide-tabs left"
                aria-label="Xem các mục trước"
                onClick={() => slide(-1)}
              >
                <ChevronLeft />
              </button>
            )}
            <nav className="step-tabs" ref={tabs} aria-label="Các mục trong bài">
              {sequence.map((i, k) => {
                const b = blocks[i]
                const complete = completed(lesson, i, progress)
                const name = nameOf(i)
                  .replace(/^\d+(?:\.\d+)*\.\s*/, '')
                  .replace(/^Bài tập (\d+) · /, '$1. ')
                  .replace(/^(?:Thực hành|Viết bài|Vận dụng|Homework|Ngữ pháp) · /, '')
                return (
                  <a
                    key={i}
                    title={b.title}
                    className={
                      (b.grammarBefore !== undefined
                        ? 'grammar-tab'
                        : b.range
                          ? 'exercise-tab'
                          : '') + (complete ? ' finished' : '')
                    }
                    aria-current={tab === i ? 'step' : undefined}
                    href={
                      inHomework && i === tab
                        ? linkQ(q!)
                        : i === tab
                          ? tabLink(id, i, q) + suffix
                          : hrefFor(i)
                    }
                  >
                    <span>
                      {complete ? (
                        <Check />
                      ) : b.workshop === 'homework' ? (
                        <ClipboardList />
                      ) : b.grammarBefore !== undefined ? (
                        <SquareFunction />
                      ) : b.range ? (
                        <PencilLine />
                      ) : (
                        <BookOpen />
                      )}
                      {labelFor(b)} {twoDigits(k + 1)}
                    </span>
                    <strong>{name}</strong>
                  </a>
                )
              })}
            </nav>
            {arrows.right && (
              <button
                className="slide-tabs right"
                aria-label="Xem các mục sau"
                onClick={() => slide(1)}
              >
                <ChevronRight />
              </button>
            )}
          </div>
          {inHomework && !presenting && (
            <div className="hw-context">
              <a className="text" href="#homework">
                <ClipboardList />
                Homework · {inHomework.title}
              </a>
              <p>{inHomework.instructions}</p>
              <small>{formatDue(inHomework.due)}</small>
              <div className="hw-meter">
                <progress aria-label="Tiến độ Homework" value={work?.done} max={work?.total} />
                <small>
                  {work?.done}/{work?.total} câu
                </small>
              </div>
            </div>
          )}
          <article
            className={
              'lesson-block ' + (grammar ? 'grammar-block ' : '') + (range ? 'workbook' : 'theory')
            }
            id={'part-' + tab}
          >
            <div className="between-row block-top">
              <span>
                {grammar ? <SquareFunction /> : range ? <PencilLine /> : <BookOpen />}
                {labelFor(block)} · {twoDigits(step + 1)}
              </span>
              {completed(lesson, tab, progress) ? (
                <small className="step-done">
                  <CircleCheck />
                  Đã xong
                </small>
              ) : range ? (
                <small>
                  Mục {step + 1}/{blocks.length}
                </small>
              ) : (
                <button className="text mark-read" onClick={markRead}>
                  <Check />
                  Đánh dấu đã học
                </button>
              )}
            </div>
            {activeQ === undefined ? (
              <>
                <GuideHeading lesson={lesson} tab={tab} />
                <LessonGuide lesson={lesson} tab={tab} />
                <Reference lesson={lesson} tab={tab} />
              </>
            ) : (
              <>
                <div className="guide-heading">
                  <h2>{grammar?.title ?? block.title}</h2>
                  {!inHomework && lesson.grammar && blocks[prior]?.grammarBefore === tab && (
                    <a
                      className="grammar-recall"
                      href={tabLink(id, prior) + suffix}
                      title={'Xem lại · ' + lesson.grammar.title}
                    >
                      <SquareFunction size={18} />
                      {lesson.grammar.formula}
                    </a>
                  )}
                </div>
                {!grammar && !block.workshop && <Reminder lesson={lesson} tab={tab} />}
                <div className={'drill-grid' + (split ? ' split' : '')}>
                  {split && (
                    <div className="drill-left">
                      {grammar ? (
                        <GrammarPanel grammar={grammar} />
                      ) : !block.chart && !block.workshop && id === '9-2' ? (
                        <ReadingPassage text={lesson.example} />
                      ) : illustrated ? (
                        <Gallery
                          key={chartName ?? activeChart ?? lesson.id}
                          names={chartName ? [chartName] : undefined}
                          chart={activeChart}
                        />
                      ) : (
                        aids.length > 0 && <Parts items={aids} />
                      )}
                      {block.workshop && <Reminder lesson={lesson} tab={tab} question={activeQ} />}
                    </div>
                  )}
                  <div className="drill-right" key={activeQ}>
                    {intro.length > 0 && !illustrated && <Parts items={intro} />}
                    {notes.length > 0 && illustrated && <Parts items={notes} />}
                    {numbers.length > 1 && (
                      <nav className="question-selector" aria-label="Chọn câu">
                        {numbers.map((n, j) => {
                          const response = progress.answers[answerKey(id, n)],
                            warn = !presenting && reviewReason(tasks[n], response)
                          return (
                            <a
                              key={n}
                              href={linkQ(n)}
                              aria-current={n === activeQ ? 'step' : undefined}
                              className={
                                presenting
                                  ? ''
                                  : warn
                                    ? 'retry'
                                    : response?.submitted
                                      ? 'complete'
                                      : response?.draft
                                        ? 'started'
                                        : ''
                              }
                              aria-label={
                                'Câu ' +
                                (j + 1) +
                                (presenting
                                  ? ''
                                  : warn
                                    ? ' cần xem lại'
                                    : response?.submitted
                                      ? ' đã nộp'
                                      : '')
                              }
                            >
                              {j + 1}
                            </a>
                          )
                        })}
                      </nav>
                    )}
                    {presenting ? (
                      <TeachingPrompt
                        lesson={lesson}
                        index={activeQ}
                        number={numbers.indexOf(activeQ) + 1}
                      />
                    ) : (
                      <Practice
                        key={activeQ}
                        index={activeQ}
                        number={numbers.indexOf(activeQ) + 1}
                        lesson={lesson}
                        store={store}
                      />
                    )}
                  </div>
                </div>
              </>
            )}
          </article>
          {!presenting && work?.complete && download && (
            <div className="lesson-celebration" role="status">
              <Trophy />
              <span>
                <strong>Đã hoàn thành Homework</strong>
                <small>Tải bài làm để gửi cho giáo viên.</small>
              </span>
              {personalSet && (
                <a className="text" href="#homework">
                  Về Homework
                </a>
              )}
              <DownloadAnswers assignment={download} store={store} />
            </div>
          )}
          {done && !inHomework && lastTab && !moreQuestions && (
            <div className="lesson-celebration" role="status">
              <Trophy />
              <span>
                <strong>Bạn đã hoàn thành bài học</strong>
                <small>
                  {meter.total - tasks.length} mục lý thuyết · {tasks.length} câu đã nộp
                </small>
              </span>
              {nextLesson && (
                <a className="text" href={finishLink}>
                  Tiếp theo · {nextLesson.numberedTitle}
                  <ChevronRight />
                </a>
              )}
            </div>
          )}
          {presenting ? (
            <div className="show-nav">
              <a className="secondary" aria-label="Trình chiếu phần trước" href={backSlide}>
                <ArrowLeft />
                <span>Trước</span>
              </a>
              <div>
                <span>{labelFor(block)}</span> ·{' '}
                {range
                  ? 'Câu ' + (numbers.indexOf(activeQ!) + 1) + '/' + numbers.length
                  : 'Mục ' + (step + 1) + '/' + blocks.length}
              </div>
              <a className="primary" aria-label="Trình chiếu phần sau" href={forwardSlide}>
                <span>
                  {moreQuestions
                    ? 'Câu tiếp'
                    : inHomework
                      ? 'Homework'
                      : !lastTab
                        ? 'Mục tiếp'
                        : nextLesson
                          ? 'Bài tiếp'
                          : meeting
                            ? 'Lớp học'
                            : 'Tổng quan'}
                </span>
                <ArrowRight />
              </a>
            </div>
          ) : (
            <div className="step-navigation">
              <a className="text" href={before}>
                <ArrowLeft />
                Quay lại
              </a>
              <button className="primary" onClick={jump}>
                {!range && !completed(lesson, tab, progress) && <Check />}
                {action}
                <ArrowRight />
              </button>
            </div>
          )}
          {!presenting && lastTab && !moreQuestions && !inHomework && remaining && (
            <a className="skip-lesson text" href={finishLink}>
              Học sau · {nextLesson?.numberedTitle || homeLabel} <ArrowUpRight />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
