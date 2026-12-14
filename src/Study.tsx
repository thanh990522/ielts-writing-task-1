import { lazy, Suspense, useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  CircleCheck,
  CircleAlert,
  History,
  ListRestart,
  Undo2,
  Clock,
  NotebookPen,
  PencilLine,
  RotateCcw,
  Send,
  Lightbulb,
  ListChecks,
  X,
} from 'lucide-react'
import { bookLength, chapters, lessons, twoDigits, type CourseLesson, type Exercise } from './course'
import { useAssessor } from './ai/useGrading'
import { GradePanel } from './ai/Grading'
import { countWords } from './ai/source'
import { recordDay, type Store } from './progress'
import { review, words, differences, blankValues, inspectBlanks } from './review'
import { recordResponse, reviewReason } from './attempts'
import { BlankSentence } from './BlankSentence'
const Illustration = lazy(() => import('./Plot'))
const ChartPanel = lazy(() => import('./Charts'))

function CompareText({ value, matches }: { value: string; matches: Set<number> }) {
  let index = 0
  return (
    <p lang="en">
      {value.split(/(\s+)/).map((token, i) => {
        if (!words(token).length || matches.has(index++)) return token
        return <mark key={i}>{token}</mark>
      })}
    </p>
  )
}

function Feedback({ task, value, excerpt }: { task: Exercise; value: string; excerpt?: boolean }) {
  const { issues, missing, same } = review(task, value, excerpt)
  const { inputMatches, answerMatches } = differences(value, task.answer)
  const slots = inspectBlanks(task, value)
  const [compare, setCompare] = useState(!task.report && !task.paragraph && !slots.length)
  const concerns = !!(issues.length || missing.length)
  return (
    <div className="feedback" role="status">
      <h3 className={concerns ? 'review-warning' : ''}>
        {concerns ? <CircleAlert /> : <CircleCheck />}
        {slots.length
          ? slots.filter((item) => item.correct).length + ' / ' + slots.length + ' ô đúng'
          : same && !issues.length
            ? 'Trùng khớp với đáp án mẫu'
            : concerns
              ? 'Đã nộp · Cần xem lại'
              : 'Đã nộp bài'}
      </h3>
      {!same && (
        <p>
          {slots.length
            ? 'Đối chiếu các ô đã điền với đáp án tham khảo bên dưới.'
            : task.short
              ? 'Cách trả lời khác mẫu vẫn có thể phù hợp với câu hỏi mở.'
              : 'Đối chiếu bằng quy tắc về từ khóa, số liệu và ngữ pháp. Cách diễn đạt khác vẫn có thể đúng.'}
        </p>
      )}
      {issues.length > 0 && (
        <div className="issues">
          <b>Điểm cần kiểm tra</b>
          <ul>
            {issues.map((issue) => (
              <li key={issue}>{issue}</li>
            ))}
          </ul>
        </div>
      )}
      {!!missing.length && (
        <p>
          <b>Đối chiếu thêm với các ý trong mẫu</b>
          <br />
          {missing.map((m) => (
            <span key={m} className="word">
              {m}
            </span>
          ))}
        </p>
      )}
      {!same && !slots.length && (
        <label className="diff-switch">
          <input type="checkbox" checked={compare} onChange={(e) => setCompare(e.target.checked)} /> Tô
          màu những từ khác mẫu
        </label>
      )}
      {compare && !same && (
        <div className="user-copy">
          <b>Bài của bạn</b>
          <CompareText value={value} matches={inputMatches} />
        </div>
      )}
      <div className="model">
        <b>{task.report ? 'Bài viết tham khảo' : 'Đáp án tham khảo'}</b>
        {compare && !same ? (
          <CompareText value={task.answer} matches={answerMatches} />
        ) : slots.length ? (
          <p lang="en">
            {task.prompt.split('___').map((chunk, i) => (
              <span key={i}>
                {chunk}
                {slots[i] && <strong className="gap-answer">{slots[i].answer}</strong>}
              </span>
            ))}
          </p>
        ) : (
          <p lang="en">{task.answer}</p>
        )}
      </div>
      <p>
        <b>Giải thích</b>
        <br />
        {task.why}
      </p>
    </div>
  )
}

function Timer() {
  const [left, setLeft] = useState(1200)
  const [until, setUntil] = useState(0)
  useEffect(() => {
    if (!until) return
    const timer = window.setInterval(() => {
      const remaining = Math.max(0, Math.ceil((until - Date.now()) / 1000))
      setLeft(remaining)
      if (!remaining) setUntil(0)
    }, 250)
    return () => clearInterval(timer)
  }, [until])
  return (
    <div className="timer">
      <Clock size={17} />
      {left ? twoDigits(Math.floor(left / 60)) + ':' + twoDigits(left % 60) : 'Hết giờ'}
      {left > 0 && (
        <button className="text" onClick={() => setUntil(until ? 0 : Date.now() + left * 1000)}>
          {until ? 'Tạm dừng' : 'Bấm giờ'}
        </button>
      )}
      <button
        className="icon"
        title="Đặt lại đồng hồ"
        onClick={() => {
          setLeft(1200)
          setUntil(0)
        }}
      >
        <RotateCcw />
      </button>
    </div>
  )
}

function Practice({
  lesson,
  store,
  index,
  next,
}: {
  lesson: CourseLesson
  store: Store
  index: number
  next: () => void
}) {
  const task = lesson.tasks[index]
  const answerPage = task.key ?? lesson.key
  const { progress, update } = store
  const id = lesson.id + '-' + index
  const response = progress.answers[id]
  const { draft = '', submitted, previous, excerpt } = response || {}
  const blanks = blankValues(task, draft)
  const [inline, setInline] = useState(blanks.length > 0)
  const filled = blanks.filter((w) => words(w).length).length
  const flagged = submitted && reviewReason(task, response)
  const { grade, cancel } = useAssessor()
  const length = task.short ? words(draft).length : countWords(draft)
  function save(text: string, submit = false) {
    cancel(id)
    update({
      answers: { ...progress.answers, [id]: recordResponse(response, text, submit) },
      dates: submit ? recordDay(progress.dates) : progress.dates,
    })
  }
  function submit() {
    save(draft, true)
    grade(lesson, index, draft, excerpt)
    requestAnimationFrame(() => {
      const heading = document.querySelector<HTMLElement>('.feedback h3')
      if (heading && heading.getBoundingClientRect().bottom > window.innerHeight - 70)
        heading.scrollIntoView({ block: 'center' })
    })
  }
  return (
    <section className="practice">
      <div className="between-row">
        <h2>{task.report ? 'Bài viết của bạn' : 'Câu ' + (index + 1) + ' / ' + lesson.tasks.length}</h2>
        {task.report && <Timer />}
      </div>
      {!task.short && !submitted && <GradePanel lesson={lesson} index={index} excerpt={excerpt} />}
      {task.report && !submitted && (
        <label className="ai-excerpt">
          <input
            type="checkbox"
            checked={!!excerpt}
            onChange={(e) =>
              update({
                answers: {
                  ...progress.answers,
                  [id]: { ...response, draft, excerpt: e.target.checked },
                },
              })
            }
          />
          Tôi chỉ nộp một phần bài viết để nhận góp ý, không tính band.
        </label>
      )}
      {!!blanks.length && (
        <div className="answer-mode">
          <span>Điền vào chỗ trống</span>
          <button className="text" onClick={() => setInline(!inline)}>
            {inline ? 'Nhập theo dòng' : 'Điền vào câu'}
          </button>
        </div>
      )}
      {inline ? (
        <BlankSentence
          task={task}
          value={draft}
          submitted={!!submitted}
          change={(text) => save(text)}
        />
      ) : (
        <>
          <p id="question">{task.prompt}</p>
          <textarea
            lang="en"
            aria-labelledby="question"
            maxLength={task.report || task.paragraph ? 10000 : 1600}
            rows={task.report ? 12 : task.paragraph ? 8 : task.short ? 2 : 4}
            placeholder={
              task.short
                ? task.answer.includes(' / ')
                  ? 'Nhập các đáp án, ngăn bằng dấu /'
                  : 'Nhập câu trả lời…'
                : task.report
                  ? 'Viết bài báo cáo của bạn bằng tiếng Anh…'
                  : 'Nhập câu trả lời bằng tiếng Anh…'
            }
            value={draft}
            onChange={(e) => save(e.target.value)}
          />
        </>
      )}
      <div className="between-row action-row">
        <small>
          {blanks.length ? filled + ' / ' + blanks.length + ' ô đã điền' : length + ' từ'}
          {task.report && !excerpt && ' / tối thiểu 150 từ'}
        </small>
        {submitted ? (
          <button className="text" onClick={() => save('')}>
            <RotateCcw /> Làm lại
          </button>
        ) : (
          <button className="primary" disabled={!length} onClick={submit}>
            Nộp bài <Send size={16} />
          </button>
        )}
      </div>
      {previous && (
        <details key={submitted ? 'result' : 'draft'} className="past-attempt">
          <summary>
            <History size={16} /> Lần nộp trước
          </summary>
          <p lang="en">{previous}</p>
          {!submitted && (
            <button className="text" onClick={() => save(previous, true)}>
              <Undo2 /> Khôi phục bài đã nộp
            </button>
          )}
        </details>
      )}
      {submitted && (
        <>
          {!task.short && (
            <GradePanel
              lesson={lesson}
              index={index}
              answer={submitted}
              result={response.ai}
              excerpt={excerpt}
            />
          )}
          <Feedback task={task} value={submitted} excerpt={excerpt} />
          {(flagged || response.reviewed) && (
            <div className="review-actions">
              <a className="text" href="#on-lai">
                <ListRestart /> Câu cần ôn
              </a>
              <button
                className="text"
                onClick={() =>
                  update({
                    answers: {
                      ...progress.answers,
                      [id]: { ...response, reviewed: !response.reviewed },
                    },
                  })
                }
              >
                {response.reviewed ? (
                  <>
                    <Undo2 /> Đưa vào ôn lại
                  </>
                ) : (
                  <>
                    <Check /> Đã hiểu
                  </>
                )}
              </button>
            </div>
          )}
          {answerPage && (
            <a className="text answer-link" href={'#sach/' + answerPage}>
              <BookOpen /> Đối chiếu trang {answerPage}
            </a>
          )}
          {index + 1 < lesson.tasks.length && (
            <button className="secondary" onClick={next}>
              Câu tiếp theo <ArrowRight />
            </button>
          )}
        </>
      )}
    </section>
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
  const index = Math.min(progress.question?.[lesson.id] ?? 0, lesson.tasks.length - 1)
  const [showNote, setShowNote] = useState(openNote)
  const { id, chapterIndex } = lesson
  const next = lessons[lessons.indexOf(lesson) + 1]
  const isDone = progress.done.includes(id)
  const chapterHref = '#chuong/' + (chapterIndex + 1)
  function select(i: number) {
    update({ question: { ...progress.question, [id]: i } })
    document.querySelector('.lesson-tabs')?.scrollIntoView({ block: 'start' })
  }
  function finish() {
    update({ done: isDone ? progress.done : [...progress.done, id], dates: recordDay(progress.dates) })
    location.hash = next ? 'hoc/' + next.id : 'tong-quan'
  }
  return (
    <div className="study">
      <div className="between-row">
        <a className="text" href={chapterHref}>
          <ArrowLeft /> {lesson.chapter.title}
        </a>
        <button className="secondary" onClick={() => setShowNote(!showNote)}>
          <NotebookPen /> Ghi chú
        </button>
      </div>
      <h1>{lesson.title}</h1>
      {lesson.pages && (
        <a className="page-ref" href={'#sach/' + lesson.pages[0]}>
          <BookOpen size={16} /> IELTS từ A đến Z · Trang {lesson.pages[0]}
          {lesson.pages.length > 1 ? '–' + lesson.pages.at(-1) : ''}
        </a>
      )}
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
      <nav className="lesson-tabs">
        <a href={'#hoc/' + id} className={!practice ? 'active' : ''}>
          <BookOpen /> Bài học
        </a>
        <a href={'#tap/' + id} className={practice ? 'active' : ''}>
          <PencilLine /> Luyện tập ({lesson.tasks.length})
        </a>
      </nav>
      <div className="study-columns">
        <aside>
          <div className="panel">
            <Suspense fallback={<p>Đang tải hình minh họa…</p>}>
              {lesson.pages ? (
                <Illustration
                  key={practice ? index : 'lesson'}
                  lesson={lesson}
                  question={practice ? index : undefined}
                  plot={practice ? lesson.tasks[index].plot : undefined}
                />
              ) : (
                <ChartPanel kind={lesson.chart} />
              )}
            </Suspense>
          </div>
          <div className="panel syllabus">
            <h3>
              <ListChecks /> {chapterIndex < bookLength ? 'Chương' : 'Bổ trợ'}{' '}
              {twoDigits((chapterIndex % bookLength) + 1)} · {chapters[chapterIndex].title}
            </h3>
            {lessons
              .filter((l) => l.chapterIndex === chapterIndex)
              .map((l) => (
                <a href={'#hoc/' + l.id} key={l.id} className={l.id === id ? 'current' : ''}>
                  {progress.done.includes(l.id) ? (
                    <CircleCheck />
                  ) : (
                    <span>{twoDigits(l.index + 1)}</span>
                  )}
                  {l.title}
                </a>
              ))}
          </div>
        </aside>
        <article className="panel">
          {!practice ? (
            <>
              <h2>{lesson.tasks[0].report ? 'Chiến lược làm bài' : 'Kiến thức trọng tâm'}</h2>
              {lesson.steps.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <div className="model">
                <b>{lesson.tasks[0].report ? 'Đề bài' : 'Ví dụ'}</b>
                <p lang="en">{lesson.example}</p>
              </div>
              <div className="tip">
                <Lightbulb />
                <div>
                  <b>Ghi nhớ</b>
                  <br />
                  {lesson.tip}
                </div>
              </div>
              <a className="primary" href={'#tap/' + id}>
                Làm bài tập <ChevronRight />
              </a>
            </>
          ) : (
            <>
              {lesson.tasks.length > 1 && (
                <div className="question-tabs">
                  {lesson.tasks.map((t, i) => {
                    const answer = progress.answers[id + '-' + i]
                    const retry = reviewReason(t, answer)
                    return (
                      <button
                        key={i}
                        aria-label={
                          'Câu ' +
                          (i + 1) +
                          (retry ? ' · Cần ôn' : answer?.submitted ? ' · Đã nộp' : '')
                        }
                        aria-current={i === index ? 'step' : undefined}
                        className={(i === index ? 'selected ' : '') + (retry ? 'to-review' : '')}
                        onClick={() => select(i)}
                      >
                        {lesson.tasks.length <= 5 ? 'Câu ' : ''}
                        {i + 1}{' '}
                        {retry ? <CircleAlert size={15} /> : answer?.submitted && <Check size={15} />}
                      </button>
                    )
                  })}
                </div>
              )}
              <Practice
                key={index}
                lesson={lesson}
                store={store}
                index={index}
                next={() => select(index + 1)}
              />
              {lesson.tasks.every((_, i) => progress.answers[id + '-' + i]?.submitted) && (
                <button className="primary finish" onClick={finish}>
                  {isDone ? (next ? 'Bài tiếp theo' : 'Về tổng quan') : 'Hoàn thành bài học'}{' '}
                  <ArrowRight />
                </button>
              )}
            </>
          )}
        </article>
      </div>
    </div>
  )
}
