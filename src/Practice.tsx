import { useState, useEffect } from 'react'
import {
  Check,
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
} from 'lucide-react'
import { answerKey, twoDigits, type CourseLesson, type Exercise } from './course'
import { questionText, analysisNotes, needsAnalysis, optionsFor } from './book/program'
import { countWords } from './wordCount'
import { recordDay, type Store } from './progress'
import { review, words, differences, blankValues, inspectBlanks } from './review'
import { recordResponse, reviewReason } from './attempts'
import { highlighted } from './book/Parts'
import { BlankSentence } from './BlankSentence'

function Level({ lesson, index }: { lesson: CourseLesson; index: number }) {
  const task = lesson.tasks[index]
  const advanced = task.grammar
    ? task.advanced
    : task.advanced ||
      task.report ||
      task.paragraph ||
      (index < lesson.start &&
        ((lesson.id === '5-3' && index >= 4) ||
          (lesson.id === '8-3' && index >= 7) ||
          (lesson.id === '8-4' && index >= 14) ||
          lesson.id === '9-4' ||
          (lesson.id === '3-6' && [2, 3].includes(index))))
  return advanced ? <span className="advanced-task">Bài tập nâng cao</span> : null
}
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

function Feedback({ task, value }: { task: Exercise; value: string }) {
  const { issues, missing, same } = review(task, value)
  const { inputMatches, answerMatches } = differences(value, task.answer)
  const slots = inspectBlanks(task, value)
  const [compare, setCompare] = useState(!task.report && !task.paragraph && !slots.length)
  const concerns = !!(issues.length || missing.length)
  return (
    <div className="feedback" role="status">
      {value && (
        <>
          {(concerns || slots.length > 0) && (
            <h3 className={concerns ? 'review-warning' : ''}>
              {concerns ? <CircleAlert /> : <CircleCheck />}
              {slots.length
                ? slots.filter((s) => s.correct).length + ' / ' + slots.length + ' ô đúng'
                : 'Cần xem lại'}
            </h3>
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
              <b>Ý cần đối chiếu</b>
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
              <input
                type="checkbox"
                checked={compare}
                onChange={(e) => setCompare(e.target.checked)}
              />{' '}
              Tô màu khác biệt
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
        <b>{value && same && !concerns && <CircleCheck aria-label="Đúng" size={18} />}Đáp án</b>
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
        ) : task.essay && task.report ? (
          <div className="model-paragraphs">
            {task.answer.split('\n\n').map((paragraph, i) => (
              <div key={i}>
                <strong>{['Mở bài', 'Thân bài 1', 'Thân bài 2', 'Kết luận'][i]}</strong>
                <p lang="en">{highlighted(paragraph, true)}</p>
              </div>
            ))}
          </div>
        ) : (
          <p lang="en">
            {task.report
              ? task.answer.replace(
                  / (?=It is clear that|In 1940,|Looking into the future,)/g,
                  '\n\n',
                )
              : task.answer}
          </p>
        )}
      </div>
      <div className="why">
        <strong>Giải thích</strong> {task.why}
      </div>
    </div>
  )
}

function Timer({ seconds }: { seconds: number }) {
  const [left, setLeft] = useState(seconds)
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
          setLeft(seconds)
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
  atHome = false,
  compact = false,
  lesson,
  store,
  index,
  number,
}: {
  atHome?: boolean
  compact?: boolean
  lesson: CourseLesson
  store: Store
  index: number
  number: number
}) {
  const task = lesson.tasks[index]
  const { progress, update } = store
  const id = answerKey(lesson.id, index)
  const response = progress.answers[id]
  const { draft = '', submitted, previous } = response || {}
  const blanks = blankValues(task, draft)
  const [inline, setInline] = useState(blanks.length > 0)
  const filled = blanks.filter((w) => words(w).length).length
  const flagged = submitted && reviewReason(task, response)
  const length = task.short ? words(draft).length : countWords(draft)

  const [shown, show] = useState(!!submitted && !compact)
  const options = optionsFor(lesson.id, index)
  const paired = index < lesson.bookQuestions && (lesson.id === '7-1' || lesson.id === '4-1')
  const promptId = 'prompt-' + id
  const feedbackId = 'answer-' + id
  const label = shown ? 'Ẩn đáp án' : 'Đáp án'
  const analysis = analysisNotes[lesson.id]?.[index]
  const remember = { ...progress.question, [lesson.id]: index }
  function save(text: string, submit = false) {
    if (submit || submitted) show(submit)
    update({
      ...(atHome ? {} : { question: remember }),
      answers: { ...progress.answers, [id]: recordResponse(response, text, submit) },
      dates: submit ? recordDay(progress.dates) : progress.dates,
    })
  }
  function submit() {
    save(draft, true)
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
      aria-label={'Câu ' + number}
    >
      <div className="between-row q-head">
        <h3>
          Câu {twoDigits(number)} {task.grammar === 'edit' ? ' · Viết lại câu' : ''}{' '}
          {submitted && <CircleCheck size={17} aria-label="Đã nộp" />}
        </h3>
        <Level lesson={lesson} index={index} />
      </div>
      {!inline && (
        <p className="question-prompt" id={promptId}>
          {questionText(lesson.id, index, task)}
        </p>
      )}
      <div>
        <div className="response-box">
          {task.report && <Timer seconds={task.essay ? 2400 : 1200} />}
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
                    ...(atHome ? {} : { question: remember }),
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
                      : compact
                        ? 2
                        : 4
              }
              placeholder={
                task.grammar === 'edit'
                  ? 'Viết lại câu hoàn chỉnh…'
                  : options.length
                    ? 'Chọn ở trên hoặc nhập đáp án…'
                    : task.short
                      ? task.answer.includes(' / ')
                        ? 'Nhập các đáp án, ngăn bằng dấu /'
                        : 'Nhập câu trả lời…'
                      : task.report
                        ? task.essay
                          ? 'Viết bài luận của bạn bằng tiếng Anh…'
                          : 'Viết bài báo cáo của bạn bằng tiếng Anh…'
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
              aria-label={label + ' câu ' + number}
              title={label}
              aria-expanded={shown}
              aria-controls={feedbackId}
              onClick={() => {
                show(!shown)
                if (!shown) bringAnswerIntoView()
              }}
            >
              {shown ? <EyeOff /> : <Eye />}
              Đáp án
            </button>
            <small>
              {blanks.length ? filled + ' / ' + blanks.length + ' ô đã điền' : length + ' từ'}
              {task.report && (task.essay ? ' / tối thiểu 250 từ' : ' / tối thiểu 150 từ')}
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
            <Feedback task={task} value={submitted || ''} key={submitted ? 'submit' : 'preview'} />
            {(lesson.id === '9-1' || lesson.id === '9-2') && !!task.alternatives?.length && (
              <div className="analysis-key">
                <b>Cách viết khác</b>
                <ul>
                  {task.alternatives.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
            )}
          </>
        )}
      </div>
      {submitted && (
        <>
          {!shown && <small className="recorded">Đã nộp</small>}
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
        </>
      )}
    </section>
  )
}

/** Presentation questions deliberately have no connection to stored student responses. */
export function TeachingPrompt({
  lesson,
  index,
  number,
}: {
  lesson: CourseLesson
  index: number
  number: number
}) {
  const [shown, show] = useState(false)
  const [write, setWrite] = useState(false)
  const task = lesson.tasks[index]
  const options = optionsFor(lesson.id, index)
  const prompt = questionText(lesson.id, index, task)
  const analysis = analysisNotes[lesson.id]?.[index]
  const id = 'prompt-' + answerKey(lesson.id, index)
  return (
    <section className="practice projected-task" aria-label={'Câu ' + number}>
      <div className="teach-number">
        Câu {twoDigits(number)} <Level lesson={lesson} index={index} />
      </div>
      <p id={id} className="question-prompt">
        {prompt}
      </p>
      {options.length > 0 && (
        <div className="project-options">
          {options.map((o) => (
            <span key={o}>{o}</span>
          ))}
        </div>
      )}
      <div className="project-actions">
        <button
          className="eye"
          aria-expanded={shown}
          aria-label={(shown ? 'Ẩn đáp án' : 'Đáp án') + ' câu ' + number}
          onClick={() => show(!shown)}
        >
          {shown ? <EyeOff /> : <Eye />}Đáp án
        </button>
        <button className="text" aria-expanded={write} onClick={() => setWrite(!write)}>
          {write ? 'Ẩn bảng viết' : 'Viết thử'}
        </button>
      </div>
      <textarea
        lang="en"
        aria-label="Bảng viết thử"
        hidden={!write}
        rows={3}
        placeholder="Viết thử cùng cả lớp…"
      />
      {shown && (
        <>
          {analysis && <p className="analysis-key">{analysis}</p>}
          <Feedback task={task} value="" />
        </>
      )}
    </section>
  )
}
