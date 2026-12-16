import { useEffect, useRef, useState } from 'react'
import {
  AlarmClock,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  ClipboardCheck,
  Clock3,
  Download,
  History,
  NotebookPen,
  Timer,
} from 'lucide-react'
import { skillBank, activityLink } from './skillBank'
import { Gallery } from './book/Guide'
import { countWords } from './wordCount'
import { recordDay, type Store } from './progress'
import { useSchool } from './school'
import {
  exams,
  formats,
  allowed,
  remaining,
  changeAttempt,
  exportText,
  finish,
  startAttempt,
  type Attempt,
  type Exam,
  type ExamLog,
  type Format,
} from './exam'

const paperFor = (a: Attempt) => exams.find((e) => e.id === a.exam)!
const resultLink = (a: Attempt) => '#luyen-thi/' + a.id
function clock(seconds: number) {
  return [Math.floor(seconds / 60), seconds % 60].map((n) => String(n).padStart(2, '0')).join(':')
}
function save(store: Store, log: ExamLog) {
  const finished = store.progress.exams?.active && !log.active
  store.update({
    exams: log,
    ...(finished && log.history[0].text.some((t) => t.trim())
      ? { dates: recordDay(store.progress.dates) }
      : {}),
  })
  if (finished && location.hash === '#thi') location.replace(resultLink(log.history[0]))
}
// Keep the deadline when navigating away, refreshing or waking up a background tab.
export function useDeadline(store: Store) {
  const log = store.progress.exams
  useEffect(() => {
    if (!log?.active) return
    const deadline = log.active.deadline
    function check() {
      if (log && Date.now() >= deadline) save(store, finish(log, Date.now()))
    }
    const timer = window.setTimeout(check, Math.max(0, deadline - Date.now()))
    document.addEventListener('visibilitychange', check)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', check)
    }
  }, [log, store.progress.dates])
}
export function Countdown({ attempt }: { attempt: Attempt }) {
  const [now, tick] = useState(Date.now)
  useEffect(() => {
    const timer = setInterval(() => tick(Date.now()), 500)
    return () => clearInterval(timer)
  }, [])
  const left = remaining(attempt, now)
  return (
    <span role="timer" className={'exam-clock' + (left < 300 ? ' urgent' : '')}>
      <Clock3 size={18} />
      {clock(left)}
    </span>
  )
}
function Parts({ a, on, select }: { a: Attempt; on: number; select: (i: number) => void }) {
  return (
    <div className="exam-parts">
      {formats[a.format].parts.map((i) => (
        <button key={i} aria-pressed={i === on} onClick={() => select(i)}>
          Task {i + 1} <small>{countWords(a.text[i])} từ</small>
        </button>
      ))}
    </div>
  )
}
function Prompt({ paper, part }: { paper: Exam; part: number }) {
  const t = paper.tasks[part]
  return (
    <div className="exam-prompt" lang="en">
      <b>WRITING TASK {part + 1}</b>
      <p>You should spend about {part ? 40 : 20} minutes on this task.</p>
      <blockquote>{t.prompt}</blockquote>
      {part === 1 && (
        <p>
          Give reasons for your answer and include any relevant examples from your own knowledge or
          experience.
        </p>
      )}
      <p>Write at least {t.min} words.</p>
      {t.chart && <Gallery chart={t.chart} />}
    </div>
  )
}
const criteria = [
  [
    'Task Achievement',
    'Đã chọn đúng đặc điểm chính, nêu tổng quan và so sánh bằng số liệu hoặc chi tiết trong hình?',
  ],
  [
    'Task Response',
    'Đã trả lời mọi phần của câu hỏi, giữ lập trường rõ và phát triển lý do bằng dẫn chứng?',
  ],
  ['Coherence & Cohesion', 'Mỗi đoạn có một trọng tâm và các ý nối tiếp hợp lý?'],
  ['Lexical Resource', 'Từ vựng đúng nghĩa, đúng kết hợp và đúng chính tả?'],
  [
    'Grammatical Range & Accuracy',
    'Các cấu trúc câu, thì, hòa hợp chủ ngữ và dấu câu đã được kiểm tra?',
  ],
]
function Result({ store, log, a }: { store: Store; log: ExamLog; a: Attempt }) {
  const [part, set] = useState(formats[a.format].parts[0])
  const [show, toggle] = useState(false)
  const paper = paperFor(a),
    t = paper.tasks[part]
  const locked = useSchool().closed.includes(t.lesson)
  const words = countWords(a.text[part])
  const elapsed = Math.max(0, Math.round((a.finished! - a.started) / 1000))
  const download = () => {
    const link = document.createElement('a')
    link.href = URL.createObjectURL(
      new Blob(['\uFEFF', exportText(a, paper)], { type: 'text/plain;charset=utf-8' }),
    )
    link.download = 'HCT-Writing-' + paper.id + '-' + a.id + '.txt'
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 3000)
  }
  return (
    <div className="exam-review">
      <div className="between-row">
        <a href="#luyen-thi" className="text">
          <ArrowLeft />
          Phòng luyện thi
        </a>
        <button className="secondary" onClick={download}>
          <Download />
          Tải bài làm
        </button>
      </div>
      <div className="section-title">
        <div>
          <small>
            {a.finished === a.deadline ? 'Hết giờ · Đã tự nộp' : 'Đã nộp bài'} · {clock(elapsed)} ·{' '}
            {new Date(a.started).toLocaleDateString('vi-VN')}
          </small>
          <h1>Writing · {paper.name}</h1>
        </div>
        <Parts
          a={a}
          on={part}
          select={(i) => {
            set(i)
            toggle(false)
          }}
        />
      </div>
      <div className="exam-columns" key={part}>
        <div className="exam-sheet">
          <h3>
            Bài của bạn <span>{words} từ</span>
          </h3>
          {words < t.min && (
            <p className="exam-alert">
              Còn thiếu {t.min - words} từ so với mức tối thiểu {t.min} từ.
            </p>
          )}
          <p className="essay-text" lang="en">
            {a.text[part] || 'Bạn chưa viết phần này.'}
          </p>
          {a.notes[part] && (
            <>
              <h3>Nháp</h3>
              <p className="essay-text">{a.notes[part]}</p>
            </>
          )}
        </div>
        <div className="exam-sheet">
          <div className="between-row">
            <h3>{show ? 'Đáp án' : 'Đề bài'}</h3>
            {!locked && (
              <button className="text" onClick={() => toggle(!show)}>
                {show ? 'Xem lại đề' : 'Xem đáp án'} <ChevronRight />
              </button>
            )}
          </div>
          {locked ? (
            <p>Bài học tương ứng đang đóng. Bài làm của bạn vẫn được lưu.</p>
          ) : show ? (
            <>
              <p className="essay-text" lang="en">
                {t.answer}
              </p>
              <p className="exam-why">{t.why}</p>
            </>
          ) : (
            <Prompt paper={paper} part={part} />
          )}
        </div>
      </div>
      <div className="section-title">
        <h2>Tự rà soát · Task {part + 1}</h2>
        {!locked && (
          <a className="text" href={'#hoc/' + t.lesson}>
            <BookOpen />
            Ôn lại bài học
          </a>
        )}
      </div>
      <div className="check-grid">
        {criteria.map(([name, label], i) => {
          if (i === 1 - part) return null
          const key = part + '-' + i,
            checked = a.checked.includes(key)
          return (
            <label key={key}>
              <input
                type="checkbox"
                checked={checked}
                onChange={() => {
                  const next = {
                    ...a,
                    checked: checked ? a.checked.filter((k) => k !== key) : [...a.checked, key],
                  }
                  store.update({
                    exams: { ...log, history: log.history.map((h) => (h.id === a.id ? next : h)) },
                  })
                }}
              />
              <span>
                <b>{name}</b>
                {label}
              </span>
            </label>
          )
        })}
      </div>
    </div>
  )
}
function Desk({ store, log, a }: { store: Store; log: ExamLog; a: Attempt }) {
  const paper = paperFor(a),
    t = paper.tasks[a.part]
  const confirm = useRef<HTMLDialogElement>(null)
  const [notes, toggle] = useState(false)
  const change = (patch: Parameters<typeof changeAttempt>[1]) =>
    save(store, changeAttempt(log, patch, Date.now()))
  const edit = (k: 'text' | 'notes', s: string) =>
    change({ [k]: a[k].map((old, i) => (i === a.part ? s : old)) })
  const words = countWords(a.text[a.part])
  const locked = useSchool().closed.includes(t.lesson)
  return (
    <div className="exam-desk">
      <div className="exam-bar">
        <a className="text" title="Về phòng thi, đồng hồ vẫn chạy" href="#luyen-thi">
          <ArrowLeft /> {paper.name}
        </a>
        <Parts a={a} on={a.part} select={(i) => change({ part: i })} />
        <Countdown attempt={a} />
        <button className="primary" onClick={() => confirm.current?.showModal()}>
          Nộp bài <Check />
        </button>
      </div>
      {store.failed && (
        <p role="alert">
          Trình duyệt không thể lưu bài. Hãy sao chép nội dung trước khi rời trang.
        </p>
      )}
      <div className="exam-columns">
        <div className="exam-sheet" key={a.part}>
          {locked ? (
            <p>Bài học đang đóng. Bạn có thể nộp phần đã viết.</p>
          ) : (
            <Prompt paper={paper} part={a.part} />
          )}
        </div>
        <div className="exam-sheet exam-editor">
          <div className="between-row">
            <b>Bài viết · Task {a.part + 1}</b>
            <button className="text" aria-expanded={notes} onClick={() => toggle(!notes)}>
              <NotebookPen />
              {notes ? 'Ẩn nháp' : 'Nháp'}
            </button>
          </div>
          {notes && (
            <textarea
              aria-label="Nháp"
              maxLength={4000}
              value={a.notes[a.part]}
              onChange={(e) => edit('notes', e.target.value)}
              placeholder="Ghi nhanh dàn ý. Phần này không tính vào bài viết."
            />
          )}
          <textarea
            lang="en"
            key={a.part}
            aria-label={'Bài viết Task ' + (a.part + 1)}
            className="exam-input"
            maxLength={16000}
            spellCheck={false}
            autoCorrect="off"
            placeholder="Write your answer here…"
            value={a.text[a.part]}
            onChange={(e) => edit('text', e.target.value)}
          />
          <div className="between-row">
            <small>{!store.failed && 'Tự lưu trên máy này'}</small>
            <b>
              {words} / {t.min} từ {words >= t.min && '✓'}
            </b>
          </div>
        </div>
      </div>
      <dialog ref={confirm} className="submit-exam">
        <h2>Nộp bài Writing?</h2>
        {formats[a.format].parts.map((i) => (
          <p key={i}>
            Task {i + 1} · {countWords(a.text[i])} từ{' '}
            {countWords(a.text[i]) < paper.tasks[i].min ? ' · Chưa đủ số từ' : ''}
          </p>
        ))}
        <small>Bài làm sẽ được lưu vào lịch sử và kết thúc lượt thi này.</small>
        <div className="between-row">
          <button className="secondary" onClick={() => confirm.current?.close()}>
            Viết tiếp
          </button>
          <button className="primary" onClick={() => save(store, finish(log, Date.now()))}>
            Xác nhận nộp
          </button>
        </div>
      </dialog>
    </div>
  )
}
export function ExamRoom({ store, id, desk }: { store: Store; id?: string; desk: boolean }) {
  const { closed } = useSchool()
  const log = store.progress.exams ?? { history: [] }
  const [format, choose] = useState<Format>(
    id === 'task-2' ? 'second' : id === 'task-1' ? 'first' : 'both',
  )
  const a = log.active
  const done = log.history.find((h) => h.id === id)
  if (desk && a) return <Desk store={store} log={log} a={a} />
  if (done) return <Result store={store} log={log} a={done} key={done.id} />
  const start = (e: Exam) => {
    if (a || !allowed(e, format, closed)) return
    store.update({ exams: { ...log, active: startAttempt(e.id, format, Date.now()) } })
    location.hash = '#thi'
  }
  return (
    <div className="exam-room">
      {skillBank
        .filter((s) => s.activities.some((a) => a.mode === 'exam'))
        .map((s) => (
          <a className="secondary" key={s.id} href={activityLink(s)}>
            Luyện thi {s.title}
          </a>
        ))}
      <div className="paper-head">
        <div>
          <div className="eyebrow">
            <Timer /> IELTS ACADEMIC
          </div>
          <h1>
            Phòng luyện thi <span>Writing</span>
          </h1>
          <p>Đồng hồ chạy liên tục, kể cả khi rời trang. Hết giờ, bài sẽ tự nộp.</p>
        </div>
        <AlarmClock className="room-stamp" />
      </div>
      {a ? (
        <a className="live-exam" href="#thi">
          <b>
            Tiếp tục {paperFor(a).name} · {formats[a.format].title}
          </b>
          <Countdown attempt={a} />
          <ArrowRight />
        </a>
      ) : (
        <>
          <div className="format-picker">
            {(Object.keys(formats) as Format[]).map((f) => (
              <button key={f} aria-pressed={format === f} onClick={() => choose(f)}>
                <ClipboardCheck />
                <span>
                  <b>{formats[f].title}</b>
                  <small>
                    {formats[f].minutes} phút ·{' '}
                    {f === 'both' ? '150 + 250' : f === 'first' ? '150' : '250'} từ
                  </small>
                </span>
              </button>
            ))}
          </div>
          <div className="section-title">
            <h2>Chọn đề luyện thi</h2>
            <small>
              {exams.length} đề · {formats[format].minutes} phút
            </small>
          </div>
          <div className="papers">
            {exams.map((e) => {
              const locked = !allowed(e, format, closed)
              return (
                <div key={e.id}>
                  <b>{e.name}</b>
                  <div>
                    {formats[format].parts.map((i) => (
                      <span key={i}>
                        <small>Task {i + 1}</small>
                        {e.tasks[i].title}
                      </span>
                    ))}
                  </div>
                  <button className="secondary" disabled={locked} onClick={() => start(e)}>
                    {locked ? 'Đang đóng' : 'Bắt đầu'}
                    <ArrowRight />
                  </button>
                </div>
              )
            })}
          </div>
        </>
      )}
      <div className="section-title">
        <h2>
          <History size={21} /> Lịch sử làm bài
        </h2>
      </div>
      <p>
        Lưu tối đa 20 lượt gần nhất trên trình duyệt này. Mở bài đã nộp để đối chiếu và tải bài làm.
      </p>
      <div className="paper-history">
        {log.history.map((h) => (
          <a href={resultLink(h)} key={h.id}>
            <span>
              <b>
                {paperFor(h).name} · {formats[h.format].title}
              </b>
              <small>
                {new Date(h.started).toLocaleString('vi-VN')} ·{' '}
                {h.finished === h.deadline ? 'Tự nộp' : 'Đã nộp'}
              </small>
            </span>
            <span>{formats[h.format].parts.map((i) => countWords(h.text[i])).join(' + ')} từ</span>
            <ChevronRight />
          </a>
        ))}
      </div>
    </div>
  )
}
