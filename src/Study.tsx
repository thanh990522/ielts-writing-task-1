import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  NotebookPen,
  PencilLine,
  CircleCheck,
  ListChecks,
  X,
  ScrollText,
  Check,
  ChevronDown,
  CircleAlert,
  ChevronRight,
} from 'lucide-react'
import { lessons, twoDigits, type CourseLesson } from './course'
import { recordDay, type Store } from './progress'
import { reviewReason } from './attempts'
import { blocksFor, questionFigure } from './book/program'
import { bookUnit, units } from './book/blocks'
import { Parts } from './book/Parts'
import { Practice } from './Practice'
const ChartPanel = lazy(() => import('./Charts'))
const BookPages = lazy(() => import('./Original').then((m) => ({ default: m.BookPages })))

function moveTo(id: string) {
  const el = document.getElementById(id)
  el?.focus({ preventScroll: true })
  el?.scrollIntoView({ block: 'start' })
}

function PageViewer({ page, close }: { page: number; close: () => void }) {
  const [number, change] = useState(page)
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    ref.current?.showModal()
  }, [])
  return (
    <dialog
      className="page-lightbox"
      ref={ref}
      aria-label="Đối chiếu với sách"
      onClose={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div>
        <div className="between-row">
          <b>IELTS từ A đến Z · Trang {number}</b>
          <button className="icon" onClick={close} aria-label="Đóng sách">
            <X />
          </button>
        </div>
        <Suspense fallback={<p>Đang mở sách…</p>}>
          <BookPages page={number} onChange={change} />
        </Suspense>
      </div>
    </dialog>
  )
}

export default function Study({
  lesson,
  practice,
  store,
  openNote,
}: {
  lesson: CourseLesson
  practice: boolean
  store: Store
  openNote: boolean
}) {
  const { progress, update } = store
  const { id, chapterIndex, tasks, pages } = lesson
  const unitIndex = bookUnit(chapterIndex)
  const unit = units[unitIndex]
  const blocks = useMemo(() => blocksFor(lesson), [lesson])
  const firstDrill = blocks.findIndex((b) => b.range)
  const [showNote, setShowNote] = useState(openNote)
  const [page, setPage] = useState(0)
  const [expanded, expand] = useState(false)
  const [active, setActive] = useState(0)
  const at = lessons.indexOf(lesson)
  const prev = lessons[at - 1],
    next = lessons[at + 1]
  const done = progress.done.includes(id)
  const answered = tasks.filter((_, i) => progress.answers[id + '-' + i]?.submitted).length
  const ready = answered === tasks.length
  const resume = Math.min(progress.question?.[id] ?? 0, tasks.length - 1)
  const root = useRef<HTMLDivElement>(null)
  function jump(target: string) {
    expand(false)
    moveTo(target)
  }
  function finish() {
    if (!done) update({ done: [...progress.done, id], dates: recordDay(progress.dates) })
    location.hash = next ? 'hoc/' + next.id : 'tong-quan'
  }
  useEffect(() => {
    const sections = root.current!.querySelectorAll<HTMLElement>('.lesson-block')
    const track = () => {
      let current = 0
      sections.forEach((section, i) => {
        if (section.getBoundingClientRect().top <= Math.min(innerHeight * 0.34, 250)) current = i
      })
      setActive(current)
    }
    track()
    window.addEventListener('scroll', track, { passive: true })
    return () => window.removeEventListener('scroll', track)
  }, [])
  useEffect(() => {
    if (!practice) return
    // A direct link from practice/review may open before the chart bundle and web fonts arrive.
    const target =
      resume === 0 && !progress.answers[id + '-0'] ? 'part-' + firstDrill : 'question-' + resume
    const align = () => document.getElementById(target)?.scrollIntoView({ block: 'start' })
    const observer = new ResizeObserver(align)
    observer.observe(root.current!)
    const stop = () => observer.disconnect()
    const timeout = window.setTimeout(stop, 3000)
    const events = ['pointerdown', 'keydown', 'wheel', 'touchstart']
    events.forEach((e) => window.addEventListener(e, stop, { once: true, passive: true }))
    align()
    return () => {
      stop()
      clearTimeout(timeout)
      events.forEach((e) => window.removeEventListener(e, stop))
    }
  }, [])
  return (
    <div className="guided">
      <div className="between-row lesson-tools">
        <a className="text" href={'#chuong/' + (chapterIndex + 1)}>
          <ArrowLeft />
          {lesson.chapter.title}
        </a>
        <div>
          {pages && (
            <button className="text source-toggle" onClick={() => setPage(pages[0])}>
              <BookOpen />
              Sách gốc
            </button>
          )}
          <button className="text" onClick={() => setShowNote(!showNote)} aria-expanded={showNote}>
            <NotebookPen />
            Ghi chú
          </button>
        </div>
      </div>
      <div className="lesson-banner">
        <div className="book-caption">
          {unit
            ? 'Bài ' + twoDigits(unitIndex + 1) + ' · ' + unit.en
            : 'Bổ trợ · ' + lesson.chapter.title}
        </div>
        <h1>{lesson.title}</h1>
        <div className="book-meta">
          {pages && (
            <span>
              <BookOpen />
              Trang {pages[0]}
              {pages.length > 1 ? '–' + pages.at(-1) : ''}
            </span>
          )}
          <span>
            <PencilLine />
            {tasks.length} câu luyện tập
          </span>
          {done && (
            <span>
              <CircleCheck />
              Đã hoàn thành
            </span>
          )}
        </div>
        <svg viewBox="0 0 295 169" className="banner-art" aria-hidden>
          <circle cx={160} cy={180} r={156} fill="#bdf7da" opacity=".08" />
          <circle cx={160} cy={180} r={128} fill="none" stroke="#76e7d184" />
          {[45, 74, 56, 101, 85, 128].map((h, i) => (
            <rect
              key={i}
              x={48 + i * 38}
              y={179 - h}
              width={27}
              height={h}
              rx={6}
              fill={i === 4 ? '#ffcc61' : '#5ee2c1'}
              opacity={i === 4 ? 1 : 0.3 + i * 0.08}
            />
          ))}
          <path className="trace" d="M10 131 60 91 99 60 137 75 175 36 213 54 256 17" />
          {[
            [60, 91],
            [99, 60],
            [137, 75],
            [175, 36],
            [213, 54],
            [256, 17],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r={5} fill="#ffd378" stroke="#036e61" />
          ))}
        </svg>
      </div>
      {showNote && (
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

      {page > 0 && <PageViewer page={page} close={() => setPage(0)} />}
      <div className="course-layout">
        <nav className={'lesson-rail' + (expanded ? ' expanded' : '')} aria-label="Trong bài">
          <button className="mobile-outline" onClick={() => expand(!expanded)} aria-expanded={expanded}>
            <ListChecks />
            Mục lục · {answered}/{tasks.length} câu
            <ChevronDown />
          </button>
          <button className="mobile-jump" onClick={() => jump('part-' + firstDrill)}>
            Bài tập <PencilLine />
          </button>
          <div className="rail-body">
            <h3>
              <ListChecks />
              Trong bài
            </h3>
            <div className="rail-index">
              {blocks.map((b, i) => (
                <button
                  key={i}
                  aria-current={i === active ? 'step' : undefined}
                  onClick={() => jump('part-' + i)}
                >
                  {b.range ? <PencilLine /> : <BookOpen />}
                  <span>{b.title}</span>
                </button>
              ))}
            </div>
            <div className="rail-meter">
              <div className="between-row">
                <b>Luyện tập</b>
                <small>
                  {answered}/{tasks.length} câu
                </small>
              </div>
              <progress max={tasks.length} value={answered} />
              <div className="rail-numbers">
                {tasks.map((t, i) => {
                  const response = progress.answers[id + '-' + i],
                    retry = reviewReason(t, response)
                  return (
                    <button
                      key={i}
                      className={
                        retry
                          ? 'retry'
                          : response?.submitted
                            ? 'complete'
                            : response?.draft
                              ? 'started'
                              : ''
                      }
                      aria-label={
                        'Câu ' +
                        (i + 1) +
                        (retry ? ' · Cần ôn' : response?.submitted ? ' · Đã nộp' : '')
                      }
                      onClick={() => jump('question-' + i)}
                    >
                      {i + 1}
                      {retry ? <CircleAlert /> : response?.submitted ? <Check /> : null}
                    </button>
                  )
                })}
              </div>
            </div>
            <button
              className="primary jump-drill"
              onClick={() => jump(answered ? 'question-' + resume : 'part-' + firstDrill)}
            >
              {answered ? 'Trở lại câu ' + (resume + 1) : 'Đến bài tập'} <ArrowRight />
            </button>
            <details className="rail-more">
              <summary>Các phần cùng chương</summary>
              {lessons
                .filter((l) => l.chapterIndex === chapterIndex)
                .map((l) => (
                  <a href={'#hoc/' + l.id} key={l.id} className={l.id === id ? 'current' : ''}>
                    {progress.done.includes(l.id) ? <CircleCheck /> : twoDigits(l.index + 1)}{' '}
                    <span>{l.title}</span>
                  </a>
                ))}
            </details>
          </div>
        </nav>
        <div className="reading-path" ref={root}>
          {blocks.map(({ range, parts, title, page }, i) => (
            <article
              key={i}
              className={'lesson-block ' + (range ? 'workbook' : 'theory')}
              id={'part-' + i}
              tabIndex={-1}
            >
              <div className="between-row block-top">
                <span>
                  {range ? <PencilLine /> : <BookOpen />}
                  {range ? 'Luyện tập' : 'Lý thuyết'} · {twoDigits(i + 1)}
                </span>
                {!!page && (
                  <button className="text" onClick={() => setPage(page)}>
                    <ScrollText />
                    Trang {page}
                  </button>
                )}
              </div>
              <h2>{title}</h2>
              <Parts items={parts} />
              {!pages && range && (
                <Suspense fallback={<p>Đang tải hình…</p>}>
                  <div className="lesson-figure">
                    <ChartPanel kind={lesson.chart} />
                  </div>
                </Suspense>
              )}
              {range &&
                Array.from({ length: range[1] - range[0] + 1 }, (_, j) => {
                  const n = range[0] - 1 + j
                  const { figure, reference } = questionFigure(lesson, blocks[i], n)
                  const end = n + 1 === range[1]
                  const target = end ? (blocks[i + 1] ? 'part-' + (i + 1) : '') : 'question-' + (n + 1)
                  return (
                    <Practice
                      openPage={setPage}
                      key={n}
                      lesson={lesson}
                      store={store}
                      index={n}
                      reference={reference}
                      figure={figure}
                      endsBlock={end}
                      next={target ? () => jump(target) : undefined}
                    />
                  )
                })}
            </article>
          ))}
          <div className="lesson-end">
            <div>
              {prev && (
                <a className="text" href={'#hoc/' + prev.id}>
                  <ArrowLeft /> Bài trước
                </a>
              )}
              {ready || done ? (
                <button className="primary" onClick={finish}>
                  {done ? (next ? 'Bài tiếp theo' : 'Về tổng quan') : 'Hoàn thành bài học'}{' '}
                  <ArrowRight />
                </button>
              ) : (
                <button
                  className="primary"
                  onClick={() =>
                    jump(
                      'question-' +
                        tasks.findIndex((_, i) => !progress.answers[id + '-' + i]?.submitted),
                    )
                  }
                >
                  Làm tiếp · {tasks.length - answered} câu <PencilLine />
                </button>
              )}
            </div>
            {next && (
              <a href={'#hoc/' + next.id}>
                <span>
                  <small>Tiếp theo</small>
                  {next.title}
                </span>
                <ChevronRight />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
