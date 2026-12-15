import { useState, useEffect } from 'react'
import {
  Check,
  ArrowRight,
  BookOpen,
  CircleAlert,
  CircleCheck,
  ListRestart,
  RotateCcw,
  Clock,
  Undo2,
  History,
  Send,
  Eye,
  EyeOff,
  ChartSpline,
} from 'lucide-react'
import { twoDigits, type CourseLesson, type Exercise } from './course'
import { questionText, analysisNotes, needsAnalysis, optionsFor } from './book/program'
import { Figure } from './book/Parts'
import { useAssessor } from './ai/useGrading'
import { GradePanel } from './ai/Grading'
import { countWords } from './ai/source'
import { recordDay, type Store } from './progress'
import { review, words, differences, blankValues, inspectBlanks } from './review'
import { recordResponse, reviewReason } from './attempts'
import { BlankSentence } from './BlankSentence'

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
      {value && (
        <>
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
              <input type="checkbox" checked={compare} onChange={(e) => setCompare(e.target.checked)} />{' '}
              Tô màu những từ khác mẫu
            </label>
          )}
          {compare && !same && (
            <div className="user-copy">
              <b>Bài của bạn</b>
              <CompareText value={value} matches={inputMatches} />
            </div>
          )}
        </>
      )}
      <div className="model">
        <b>{task.report ? 'Bài viết tham khảo' : 'Đáp án tham khảo'}</b>
        {value && compare && !same ? (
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
          <p lang="en">
            {task.report
              ? task.answer.replace(/ (?=It is clear that|In 1940,|Looking into the future,)/g, '\n\n')
              : task.answer}
          </p>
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

function Pair({
  lesson,
  value,
  change,
}: {
  lesson: string
  value: string
  change: (value: string) => void
}) {
  const labels =
    lesson === '7-1' ? ['So sánh hơn', 'So sánh nhất'] : ['Nhóm A, B, C, D', 'Động từ quá khứ']
  const fields = value.includes(' / ') ? value.split(' / ') : value.split(/[/;\n]/)
  return (
    <div className="pair">
      {labels.map((label, i) => (
        <label key={label}>
          {label}
          <input
            type="text"
            maxLength={180}
            autoComplete="off"
            value={fields[i] || ''}
            onChange={(event) => {
              const next = [fields[0] || '', fields[1] || '']
              next[i] = event.target.value.replaceAll('/', '')
              change(next.join(' / '))
            }}
          />
        </label>
      ))}
    </div>
  )
}

export function Practice({
  lesson,
  store,
  index,
  figure,
  reference,
  next,
  endsBlock,
  openPage,
}: {
  lesson: CourseLesson
  store: Store
  index: number
  figure?: string
  reference?: string
  next?: () => void
  endsBlock: boolean
  openPage: (page: number) => void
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

  const [showChart, setShowChart] = useState(false)
  const [shown, show] = useState(!!submitted)
  const options = optionsFor(lesson.id, index)
  const paired = lesson.id === '7-1' || lesson.id === '4-1'
  const promptId = 'prompt-' + id
  const feedbackId = 'answer-' + id
  const label = shown ? 'Ẩn đáp án' : 'Xem đáp án'
  const analysis = analysisNotes[lesson.id]?.[index]
  const remember = { ...progress.question, [lesson.id]: index }
  function save(text: string, submit = false) {
    cancel(id)
    if (submit || submitted) show(submit)
    update({
      question: remember,
      answers: { ...progress.answers, [id]: recordResponse(response, text, submit) },
      dates: submit ? recordDay(progress.dates) : progress.dates,
    })
  }
  function submit() {
    save(draft, true)
    grade(lesson, index, draft, excerpt)
    bringAnswerIntoView()
  }
  function bringAnswerIntoView() {
    requestAnimationFrame(() => {
      const heading = document.getElementById(feedbackId)
      if (heading && heading.getBoundingClientRect().top > window.innerHeight - 160)
        window.scrollBy(
          0,
          heading.getBoundingClientRect().top - Math.max(165, window.innerHeight * 0.5),
        )
    })
  }
  return (
    <section
      className={'practice' + (submitted ? ' submitted' : '')}
      tabIndex={-1}
      id={'question-' + index}
      aria-label={'Câu ' + (index + 1)}
    >
      <div className="between-row q-head">
        <h3>
          Câu {twoDigits(index + 1)} {submitted && <CircleCheck size={17} aria-label="Đã nộp" />}
        </h3>

        {reference && (
          <button
            className="text ref-chart"
            aria-expanded={showChart}
            onClick={() => setShowChart(!showChart)}
          >
            <ChartSpline />
            {showChart ? 'Ẩn hình' : 'Xem lại hình'}
          </button>
        )}
      </div>
      {reference && showChart && <Figure name={reference} />}
      {!inline && (
        <p className="question-prompt" id={promptId}>
          {questionText(lesson.id, index, task)}
        </p>
      )}
      <div className={figure ? 'answer-layout' : ''}>
        {figure && <Figure name={figure} />}
        <div className="response-box">
          {task.report && <Timer />}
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

          {needsAnalysis(lesson.id, index) && (
            <label className="analysis-field">
              Phân tích biểu đồ <small>· Tùy chọn</small>
              <textarea
                rows={3}
                maxLength={2000}
                value={response?.analysis ?? ''}
                onChange={(e) =>
                  update({
                    question: remember,
                    answers: {
                      ...progress.answers,
                      [id]: { ...response, draft, analysis: e.target.value },
                    },
                  })
                }
                placeholder="Ghi xu hướng, điểm nổi bật hoặc sự khác biệt…"
              />
            </label>
          )}
          {options.length > 0 && (
            <div className="choices" role="group" aria-label="Chọn nhanh">
              {options.map((option) => (
                <button key={option} aria-pressed={draft === option} onClick={() => save(option)}>
                  {option}
                </button>
              ))}
            </div>
          )}
          {inline ? (
            <BlankSentence
              id={promptId}
              task={task}
              value={draft}
              submitted={!!submitted}
              change={(text) => save(text)}
            />
          ) : paired ? (
            <Pair lesson={lesson.id} value={draft} change={save} />
          ) : (
            <textarea
              lang="en"
              aria-labelledby={promptId}
              maxLength={task.report || task.paragraph ? 10000 : 1600}
              rows={
                task.report
                  ? 12
                  : task.paragraph
                    ? 7
                    : task.short
                      ? task.answer.length > 48
                        ? 3
                        : 1
                      : 4
              }
              placeholder={
                options.length
                  ? 'Chọn ở trên hoặc nhập đáp án…'
                  : task.short
                    ? task.answer.includes(' / ')
                      ? 'Nhập các đáp án, ngăn bằng dấu /'
                      : 'Nhập câu trả lời…'
                    : task.report
                      ? 'Viết bài báo cáo của bạn bằng tiếng Anh…'
                      : needsAnalysis(lesson.id, index)
                        ? 'Viết đoạn khái quát bằng tiếng Anh…'
                        : 'Nhập câu trả lời bằng tiếng Anh…'
              }
              value={draft}
              onChange={(e) => save(e.target.value)}
            />
          )}
          <div className="between-row action-row">
            {' '}
            <button
              className="eye"
              aria-label={label + ' câu ' + (index + 1)}
              title={label}
              aria-expanded={shown}
              aria-controls={feedbackId}
              onClick={() => {
                show(!shown)
                if (!shown) bringAnswerIntoView()
              }}
            >
              {shown ? <EyeOff /> : <Eye />}
              {label}
            </button>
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
        </div>
      </div>
      <div id={feedbackId} hidden={!shown}>
        {shown && (
          <>
            {analysis && (
              <p className="analysis-key">
                <b>Phân tích mẫu</b>
                <br />
                {analysis}
              </p>
            )}
            <Feedback
              task={task}
              value={submitted || ''}
              excerpt={excerpt}
              key={submitted ? 'submit' : 'preview'}
            />
            {(lesson.id === '9-1' || lesson.id === '9-2') && !!task.alternatives?.length && (
              <div className="analysis-key">
                <b>Cách viết khác trong sách</b>
                <ul>
                  {task.alternatives.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
            )}
            {answerPage && (
              <button className="text answer-link" onClick={() => openPage(answerPage)}>
                <BookOpen /> Đối chiếu trang {answerPage}
              </button>
            )}
          </>
        )}
      </div>
      {submitted && (
        <>
          {!shown && <small className="recorded">Đã nộp · Mở đáp án để xem nhận xét</small>}
          {!task.short && (
            <GradePanel
              lesson={lesson}
              index={index}
              answer={submitted}
              result={response.ai}
              excerpt={excerpt}
            />
          )}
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

          {next && (
            <button className="secondary" onClick={next}>
              {endsBlock ? 'Phần tiếp theo' : 'Câu tiếp theo'}
              <ArrowRight />
            </button>
          )}
        </>
      )}
    </section>
  )
}
