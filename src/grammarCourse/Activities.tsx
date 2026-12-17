import { useEffect, useState } from 'react'
import { Check, Eye, EyeOff, Headphones, RotateCcw, Square, X } from 'lucide-react'
import { countWords } from '../wordCount'
import { Chart, Forest } from './Figures'
import { correct, type Attempt, type Exam, type Question, type UnitLog } from './model'

export type Save = (key: string, response: Attempt) => void
type Editor = { attempt?: Attempt; save: (response: Attempt) => void; teaching: boolean }
function Reveal({ show, toggle }: { show: boolean; toggle: () => void }) {
  const Icon = show ? EyeOff : Eye
  return (
    <button type="button" className="gc-eye" aria-expanded={show} onClick={toggle}>
      <Icon size={17} /> Đáp án
    </button>
  )
}
function Item({
  question: q,
  n,
  attempt,
  save,
  teaching,
}: Editor & { question: Question; n: number }) {
  const [shown, reveal] = useState(false)
  const value = attempt?.value ?? ''
  const sent = attempt?.sent
  const right = correct(q, value)
  const [before, after] = q.prompt.split('___')
  return (
    <form
      className="gc-item"
      onSubmit={(e) => {
        e.preventDefault()
        if (!value.trim() || teaching || sent) return
        save({ value, sent: true })
        reveal(true)
      }}
    >
      <p>
        <b>{n + 1}</b>{' '}
        <span>
          {before}
          <strong>___</strong>
          {after}
        </span>
      </p>
      {q.choices ? (
        <div className="gc-choices">
          {q.choices.map((option) => (
            <button
              type="button"
              lang="en"
              key={option}
              disabled={sent}
              aria-pressed={option === value}
              onClick={() => save({ value: option })}
            >
              {option}
            </button>
          ))}
        </div>
      ) : (
        <input
          lang="en"
          autoComplete="off"
          spellCheck={false}
          readOnly={sent}
          aria-label={'Trả lời câu ' + (n + 1)}
          value={value}
          onChange={(e) => save({ value: e.target.value })}
          placeholder={teaching ? 'Viết thử…' : 'Nhập đáp án…'}
        />
      )}
      <div className="gc-line">
        {!teaching &&
          (sent ? (
            <button
              key="retry"
              className="gc-retry"
              type="button"
              onClick={() => {
                reveal(false)
                save({ value })
              }}
            >
              <RotateCcw size={15} />
              Làm lại
            </button>
          ) : (
            <button className="gc-submit" type="submit" disabled={!value.trim()}>
              Nộp bài
            </button>
          ))}
        {sent && (
          <span role="status" className={right ? 'gc-right' : 'gc-wrong'}>
            {right ? <Check size={16} /> : <X size={16} />}
            {right ? 'Đúng' : 'Xem lại'}
          </span>
        )}
        <Reveal show={shown} toggle={() => reveal(!shown)} />
      </div>
      {shown && (
        <div className="gc-key">
          <b lang="en">{q.answers.join(' / ')}</b>
          <p>{q.why}</p>
        </div>
      )}
    </form>
  )
}

export function Questions({
  questions,
  offset = 0,
  stage,
  log,
  save,
  teaching,
}: {
  questions: Question[]
  offset?: number
  stage: number
  log: UnitLog
  save: Save
  teaching: boolean
}) {
  return (
    <div className="gc-questions">
      {questions.map((q, i) => {
        const id = stage + '-' + (offset + i)
        return (
          <Item
            key={id}
            question={q}
            n={offset + i}
            attempt={log.responses?.[id]}
            save={(a) => save(id, a)}
            teaching={teaching}
          />
        )
      })}
    </div>
  )
}
export function Listen({ text }: { text: string }) {
  const [on, play] = useState(false)
  const [failed, setFailed] = useState(false)
  const [rate, speed] = useState(1)
  const [visible, show] = useState(false)
  const supported = !!window.speechSynthesis && !!window.SpeechSynthesisUtterance
  useEffect(
    () => () => {
      if (supported) window.speechSynthesis.cancel()
    },
    [supported],
  )
  function start() {
    const engine = window.speechSynthesis
    if (on) {
      play(false)
      engine.cancel()
      return
    }
    play(true)
    setFailed(false)
    const lines = text.split('\n')
    const voices = engine.getVoices().filter((v) => v.lang.startsWith('en'))
    const narrators = [...new Set(lines.map((line) => line.split(':')[0]))]
    lines.forEach((line, i) => {
      const speech = new SpeechSynthesisUtterance(line.replace(/^[A-Za-z]+: /, ''))
      speech.lang = 'en-GB'
      const voice = voices[narrators.indexOf(line.split(':')[0]) % voices.length]
      if (voice && line.includes(':')) {
        speech.voice = voice
        speech.lang = voice.lang
      }
      speech.rate = rate
      if (i === lines.length - 1) speech.onend = () => play(false)
      speech.onerror = (e) => {
        if (!['canceled', 'interrupted'].includes(e.error)) {
          setFailed(true)
          play(false)
          engine.cancel()
        }
      }
      engine.speak(speech)
    })
  }
  return (
    <div className="gc-audio">
      <div className="gc-line">
        {supported && (
          <>
            <button type="button" onClick={start} className="gc-submit">
              {on ? <Square size={16} /> : <Headphones size={16} />}
              {on ? 'Dừng' : 'Nghe bài'}
            </button>
            <select
              aria-label="Tốc độ đọc"
              disabled={on}
              value={rate}
              onChange={(e) => speed(+e.target.value)}
            >
              {[0.75, 1, 1.25].map((r) => (
                <option key={r} value={r}>
                  {r}×
                </option>
              ))}
            </select>
          </>
        )}
        <button
          type="button"
          className="gc-eye"
          aria-expanded={visible}
          onClick={() => show(!visible)}
        >
          {visible ? 'Ẩn' : 'Xem'} lời thoại
        </button>
      </div>
      <small role="status">
        {failed || !supported
          ? 'Thiết bị chưa phát được giọng đọc tiếng Anh. Bạn có thể xem lời thoại.'
          : 'Giọng đọc của trình duyệt · Lời thoại biên soạn theo sách'}
      </small>
      {visible && (
        <div className="gc-text" lang="en">
          {text}
        </div>
      )}
    </div>
  )
}

type OpenExam = Extract<Exam, { model: string }>
function OpenResponse({ exam, attempt, save, teaching }: Editor & { exam: OpenExam }) {
  const [shown, reveal] = useState(false)
  const text = attempt?.value ?? ''
  const sent = attempt?.sent
  const words = countWords(text)
  return (
    <div className="gc-open">
      <div className="gc-line">
        <h3>{teaching ? 'Viết thử' : exam.words ? 'Bài viết của bạn' : 'Ghi lại câu trả lời'}</h3>
        <small>
          {words}
          {exam.words ? ' / ' + exam.words + ' từ' : ' từ'}
        </small>
      </div>
      <textarea
        lang="en"
        spellCheck={false}
        rows={exam.words ? 13 : 8}
        aria-label="Câu trả lời của bạn"
        value={text}
        readOnly={sent}
        onChange={(e) => save({ value: e.target.value })}
        placeholder={
          exam.words
            ? 'Viết ít nhất ' + exam.words + ' từ…'
            : 'Ghi dàn ý hoặc viết lại phần nói của bạn…'
        }
      />
      <div className="gc-line">
        {!teaching &&
          (sent ? (
            <button
              className="gc-retry"
              onClick={() => {
                save({ value: text })
                reveal(false)
              }}
            >
              <RotateCcw size={16} />
              Làm lại
            </button>
          ) : (
            <button
              className="gc-submit"
              disabled={!words}
              onClick={() => {
                save({ value: text, sent: true })
                reveal(true)
              }}
            >
              Nộp bài
            </button>
          ))}
        {sent && (
          <span className="gc-right" role="status">
            <Check size={16} />
            Đã nộp
          </span>
        )}
        <Reveal show={shown} toggle={() => reveal(!shown)} />
      </div>
      {sent && exam.words && words < exam.words && (
        <p className="gc-short">Bài còn thiếu {exam.words - words} từ so với yêu cầu.</p>
      )}
      <div className="gc-checks">
        <b>Tự đối chiếu</b>
        {exam.checks.map((line) => (
          <label key={line}>
            <input type="checkbox" />
            {line}
          </label>
        ))}
      </div>
      {shown && (
        <div className="gc-key">
          <b>Bài mẫu</b>
          <div className="gc-text" lang="en">
            {exam.model}
          </div>
        </div>
      )}
    </div>
  )
}

export function ExamPractice({
  exam,
  log,
  save,
  teaching,
}: {
  exam: Exam
  log: UnitLog
  save: Save
  teaching: boolean
}) {
  return (
    <div className="gc-split">
      <section className="gc-source">
        <small>{exam.skill}</small>
        <h3>{exam.format}</h3>
        <p>{exam.instruction}</p>
        {exam.figure === 'forest' && <Forest />}
        {exam.skill === 'Listening' ? (
          <Listen text={exam.text} />
        ) : (
          <div className="gc-text" lang="en">
            {exam.text}
          </div>
        )}
        {(exam.figure === 'leisure' || exam.figure === 'employment') && (
          <Chart figure={exam.figure} />
        )}
      </section>
      {'questions' in exam ? (
        <Questions questions={exam.questions} stage={2} log={log} save={save} teaching={teaching} />
      ) : (
        <OpenResponse
          exam={exam}
          attempt={log.responses?.['2-0']}
          save={(a) => save('2-0', a)}
          teaching={teaching}
        />
      )}
    </div>
  )
}
