import { useState, useEffect, useRef } from 'react'
import {
  ArrowLeft,
  LockKeyhole,
  ChevronRight,
  SquareFunction,
  ArrowRight,
  BookOpen,
  Check,
  CircleCheck,
  NotebookPen,
  PencilLine,
  X,
  Layers,
  ChevronDown,
  ChevronLeft,
  Trophy,
} from 'lucide-react'
import {
  chapterLink,
  answerKey,
  readingKey,
  essayLessons,
  twoDigits,
  type CourseLesson,
} from './catalog'
import { recordDay, type Store } from './progress'
import { bookUnit, units } from './book/blocks'
import { GuideHeading, LessonGuide, Reference } from './book/Guide'
import { ExercisePanel, exercisePage } from './ExercisePanel'
import { guideFor } from './book/guides'
import { PresentButton, useSlideKeys, type Presentation } from './Presentation'
import {
  paths,
  classSlides,
  slideTabs,
  classQuestionCount,
  type Slide,
  currentStep,
  completed,
  lessonMeter,
  tabLink,
} from './path'
import { meetingLink, type Meeting } from './schedule'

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

export default function Study({
  lesson,
  route,
  option,
  store,
  meeting,
  mode,
}: {
  mode: Presentation
  lesson: CourseLesson
  route: string
  option?: string
  store: Store
  meeting?: Meeting
}) {
  const essay = !!lesson.essayGuides
  const suffix = meeting ? '/buoi/' + meeting.id : ''
  const homeLabel = meeting ? 'Về buổi học' : 'Về danh sách bài'
  const { progress, update } = store
  const { id, chapterIndex } = lesson
  const unitIndex = bookUnit(chapterIndex)
  const unit = units[unitIndex]
  const blocks = paths[id]
  const { tab: source, q } = currentStep(lesson, route, option, progress)
  const sequence = classSlides[id]
  const step = Math.max(
    0,
    sequence.findIndex((s) => slideTabs(s).includes(source)),
  )
  const { tab, guide, drill } = sequence[step]
  const block = blocks[tab]
  const grammar = block.grammarBefore !== undefined ? lesson.grammar : undefined
  const prior = sequence[step - 1]
  const next = sequence[step + 1]
  const { presenting } = mode
  const nameOf = (s: Slide) =>
    guideFor(lesson, s.tab)?.title ??
    blocks[s.tab].title.replace(/^(?:Thực hành|Viết bài|Vận dụng|Ngữ pháp) · /, '')
  const labelFor = (s: Slide) =>
    blocks[s.tab].grammarBefore !== undefined
      ? 'Ngữ pháp'
      : s.drill === undefined
        ? 'Lý thuyết'
        : blocks[s.drill].workshop
          ? 'Vận dụng'
          : s.guide !== undefined
            ? 'Học & luyện'
            : 'Luyện tập'
  const isDone = (s: Slide) => slideTabs(s).every((t) => completed(lesson, t, progress))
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
  const meter = lessonMeter(lesson, progress)
  const count = classQuestionCount(lesson)
  const done = meter.done === meter.total
  const pathHome = meeting
    ? meetingLink(meeting)
    : essay
      ? '#task-2/' + (chapterIndex - essayLessons[0].chapterIndex + 1)
      : unit
        ? '#bai/' + (unitIndex + 1)
        : chapterLink(chapterIndex)
  const page = drill === undefined ? undefined : exercisePage(lesson, drill, q)
  const linkQ = (n: number) => tabLink(id, drill!, n) + suffix
  const hrefFor = (s: Slide | undefined, back = false) => {
    if (!s) return pathHome
    if (s.drill === undefined) return tabLink(id, s.tab) + suffix
    const r = blocks[s.drill].range!
    if (back) return tabLink(id, s.drill, r[1] - 1) + suffix
    if (presenting || (s.guide !== undefined && !completed(lesson, s.guide, progress)))
      return tabLink(id, s.tab) + suffix
    for (let k = r[0] - 1; k < r[1]; k++)
      if (!progress.answers[answerKey(id, k)]?.submitted) return tabLink(id, s.drill, k) + suffix
    return tabLink(id, s.tab) + suffix
  }
  const before = page?.previous !== undefined ? linkQ(page.previous) : hrefFor(prior, true)
  const last = !next && page?.next === undefined
  const target = page?.next !== undefined ? linkQ(page.next) : hrefFor(next)
  const action = last
    ? homeLabel
    : page?.next !== undefined
      ? 'Nhóm câu tiếp'
      : grammar
        ? 'Áp dụng ngay'
        : blocks[next.tab].grammarBefore !== undefined
          ? 'Luyện ngữ pháp'
          : 'Mục tiếp theo'
  const markRead = () => {
    if (guide !== undefined && !completed(lesson, guide, progress))
      update({
        read: [...(progress.read || []), readingKey(id, guide)],
        dates: recordDay(progress.dates),
      })
  }
  const jump = () => {
    markRead()
    location.hash = target
  }
  useSlideKeys(presenting, before, target)
  const missing = sequence.find((s) => s.tab !== tab && !isDone(s))
  useEffect(() => {
    if (!presenting) {
      const cursor = tabLink(id, source, q)
      update({
        last: id,
        cursor: { ...progress.cursor, [id]: cursor },
        ...(q !== undefined ? { question: { ...progress.question, [id]: q } } : {}),
      })
    }
    const node = tabs.current?.querySelector<HTMLElement>('[aria-current="step"]')
    if (node && tabs.current)
      tabs.current.scrollLeft = node.offsetLeft - (tabs.current.clientWidth - node.offsetWidth) / 2
  }, [id, source, q, presenting])
  return (
    <div className={'guided hct-study studio' + (essay ? ' essay-study' : '')}>
      {presenting && (
        <div className="show-bar">
          <img src="./logo.svg" alt="IELTS with HCT" />
          <div className="show-title">
            <small>{unit?.name ?? lesson.chapter.title}</small>
            <a className="exit-lesson" href={pathHome} title={homeLabel}>
              <ArrowLeft size={18} />
              {lesson.numberedTitle}
            </a>
          </div>
          <label className="show-section">
            Mục {step + 1}/{sequence.length} <ChevronDown />
            <select
              aria-label="Chọn mục trình chiếu"
              value={tab}
              onChange={(e) => {
                location.hash = tabLink(id, +e.target.value) + suffix
              }}
            >
              {sequence.map((s, k) => (
                <option key={s.tab} value={s.tab}>
                  {k + 1}. {nameOf(s)}
                </option>
              ))}
            </select>
          </label>
          <PresentButton mode={mode} />
          <progress max={sequence.length} value={step + 1} aria-label="Vị trí trong bài" />
        </div>
      )}
      <div className="between-row lesson-tools">
        <div className="lesson-crumb lesson-return">
          <a href={pathHome} aria-label={homeLabel} className="text">
            <ArrowLeft />
            <span>{homeLabel}</span>
          </a>
        </div>
        <div className="studio-tools">
          <button className="text" onClick={() => setShowNote(!showNote)} aria-expanded={showNote}>
            <NotebookPen />
            Ghi chú của tôi
          </button>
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
              {sequence.map((s, k) => {
                const i = s.tab
                const b = blocks[i]
                const complete = isDone(s)
                const name = nameOf(s)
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
                        : s.drill !== undefined
                          ? 'exercise-tab'
                          : '') + (complete ? ' finished' : '')
                    }
                    aria-current={tab === i ? 'step' : undefined}
                    href={hrefFor(s)}
                  >
                    <span>
                      {complete ? (
                        <Check />
                      ) : b.grammarBefore !== undefined ? (
                        <SquareFunction />
                      ) : s.drill !== undefined ? (
                        <PencilLine />
                      ) : (
                        <BookOpen />
                      )}
                      {labelFor(s)} {twoDigits(k + 1)}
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
          <article
            className={
              'lesson-block ' +
              (grammar ? 'grammar-block ' : '') +
              (drill !== undefined ? 'workbook' : 'theory')
            }
            id={'part-' + tab}
          >
            <div className="between-row block-top">
              <span>
                {grammar ? <SquareFunction /> : drill !== undefined ? <PencilLine /> : <BookOpen />}
                {labelFor(sequence[step])} · {twoDigits(step + 1)}
              </span>
              {isDone(sequence[step]) ? (
                <small className="step-done">
                  <CircleCheck />
                  Đã xong
                </small>
              ) : guide !== undefined && !completed(lesson, guide, progress) ? (
                <button className="text mark-read" onClick={markRead}>
                  <Check />
                  Đánh dấu đã học
                </button>
              ) : (
                <small>
                  Mục {step + 1}/{sequence.length}
                </small>
              )}
            </div>
            {drill === undefined ? (
              <>
                <GuideHeading lesson={lesson} tab={tab} />
                <LessonGuide lesson={lesson} tab={tab} />
                <Reference lesson={lesson} tab={tab} />
              </>
            ) : (
              <>
                <div className="guide-heading">
                  <h2>{grammar?.title ?? nameOf(sequence[step])}</h2>
                  {lesson.grammar && prior && blocks[prior.tab].grammarBefore !== undefined && (
                    <a
                      className="grammar-recall"
                      href={tabLink(id, prior.tab) + suffix}
                      title={'Xem lại · ' + lesson.grammar.title}
                    >
                      <SquareFunction size={18} />
                      {lesson.grammar.formula}
                    </a>
                  )}
                </div>
                <ExercisePanel
                  lesson={lesson}
                  store={store}
                  presenting={presenting}
                  tab={drill}
                  guide={guide}
                  q={q}
                  link={linkQ}
                />
              </>
            )}
          </article>
          {!presenting && last && done && (
            <div className="lesson-celebration" role="status">
              <Trophy />
              <span>
                <strong>Bạn đã hoàn thành {lesson.lessonLabel}</strong>
                <small>
                  {meter.total - count} mục lý thuyết · {count} câu đã nộp
                </small>
              </span>
            </div>
          )}
          {presenting ? (
            <div className="show-nav">
              <a
                className="secondary"
                aria-label={
                  step === 0 && page?.previous === undefined ? homeLabel : 'Trình chiếu phần trước'
                }
                href={before}
              >
                <ArrowLeft />
                <span>{step === 0 && page?.previous === undefined ? 'Danh sách' : 'Trước'}</span>
              </a>
              <div>
                <span>{labelFor(sequence[step])}</span> · Mục {step + 1}/{sequence.length}
              </div>
              <a
                className="primary"
                aria-label={last ? homeLabel : 'Trình chiếu phần sau'}
                href={target}
              >
                <span>{last ? homeLabel : page?.next !== undefined ? 'Câu tiếp' : 'Mục tiếp'}</span>
                <ArrowRight />
              </a>
            </div>
          ) : (
            <div className="step-navigation">
              <a className="text" href={before}>
                <ArrowLeft />
                {!prior && page?.previous === undefined ? 'Danh sách' : 'Quay lại'}
              </a>
              {last && missing && (
                <a className="text remaining" href={hrefFor(missing)}>
                  Học phần còn lại
                </a>
              )}
              <button className="primary" onClick={jump}>
                {guide !== undefined && !completed(lesson, guide, progress) && <Check />}
                {action}
                <ArrowRight />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
