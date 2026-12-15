import { useRef, useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Download,
  FileUp,
  LoaderCircle,
  LockKeyhole,
  Sparkles,
  SquarePen,
} from 'lucide-react'
import { lessons, type CourseLesson } from '../course'
import { useAssessor } from './useGrading'
import { corrected, criteria, type Assessment } from './assess'
import { rubricUrl, rubricVersion } from './rubric'
import { handoff, submission } from './source'
import { useSchool } from '../school'
import './grading.css'

const names = {
  TA: 'Đáp ứng yêu cầu đề',
  CC: 'Mạch lạc và liên kết',
  LR: 'Vốn từ vựng',
  GRA: 'Độ đa dạng và chính xác ngữ pháp',
}
const calibration = 'Chưa hiệu chỉnh bằng bộ bài có điểm tham chiếu.'
function Spinner() {
  return <LoaderCircle size={17} aria-hidden className="ai-spinner" />
}

function Elapsed({ started }: { started: number }) {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [])
  const seconds = Math.max(0, Math.floor((now - started) / 1000))
  return (
    <small className="ai-elapsed" aria-hidden="true">
      {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}
    </small>
  )
}

export function GradingPage({ from }: { from?: string }) {
  const { enable, disable, model, error, loading, jobs } = useAssessor()
  const input = useRef<HTMLInputElement>(null)
  const { closed } = useSchool()
  const reports = lessons.filter((l) => !closed.includes(l.id) && l.tasks.some((t) => t.report))
  const back = lessons.find((l) => l.id === from && !closed.includes(l.id))
  const pending = Object.keys(jobs).filter((key) => !jobs[key].failed)
  return (
    <div className="ai-page">
      <a className="text" href={back ? '#tap/' + back.id : '#luyen-tap'}>
        <ArrowLeft />
        {back ? 'Trở lại bài đang viết' : 'Luyện tập'}
      </a>
      <div className="ai-hero">
        <div className="ai-kicker">
          <Sparkles size={18} /> ACADEMIC WRITING · TASK 1
        </div>
        <h1>Chấm bài bằng AI</h1>
        <p>
          Nhận góp ý bằng tiếng Việt, xem dẫn chứng trong bài và luyện lại các lỗi cần ưu tiên. Bật một
          lần trong thẻ này để tự động chấm khi nhấn <b>Nộp bài</b>.
        </p>
        <div className="ai-criteria">
          {Object.entries(names).map(([code, title]) => (
            <div key={code}>
              <b>{code}</b>
              {title}
            </div>
          ))}
        </div>
      </div>
      <div className="ai-columns">
        <section className="panel ai-config">
          <h2>
            <Cpu /> AI trên thiết bị
          </h2>
          {model ? (
            <>
              <strong className="ai-online" role="status">
                <CheckCircle2 size={18} /> Đã bật · {model}
              </strong>
              <p>
                Khi bạn nộp câu, đoạn hoặc bài viết, AI sẽ đọc đề và nhận xét bài gốc. Các ô điền ngắn
                vẫn được đối chiếu ngay với đáp án.
              </p>
              {pending.length > 0 && (
                <p role="status">Đang xử lý {pending.length} bài. Tắt AI sẽ hủy các lượt đang chấm.</p>
              )}
              <div className="ai-buttons">
                <a
                  href={back || reports.length ? '#tap/' + (back || reports[0]).id : '#luyen-tap'}
                  className="primary"
                >
                  {back ? 'Trở lại làm bài' : 'Viết bài đầu tiên'} <ArrowRight />
                </a>
                <button className="text" onClick={disable}>
                  Tắt AI
                </button>
              </div>
            </>
          ) : loading ? (
            <div role="status" className="ai-buttons">
              <Spinner />
              {loading}
              <button className="text" onClick={disable}>
                Hủy
              </button>
            </div>
          ) : (
            <>
              <p>
                Tải Qwen2.5 3B Instruct từ Hugging Face (khoảng 2,1 GB) hoặc mở một tệp mô hình Instruct
                dạng GGUF trên máy. Nên dùng Chrome mới trên máy tính, có ít nhất 4 GB RAM trống.
              </p>
              <div className="ai-buttons">
                <button className="primary" onClick={() => void enable()}>
                  <Download /> Tải và bật AI
                </button>
                <button className="secondary" onClick={() => input.current?.click()}>
                  <FileUp /> Chọn tệp GGUF
                </button>
                <input
                  aria-label="Tệp mô hình GGUF"
                  hidden
                  ref={input}
                  type="file"
                  accept=".gguf"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    e.target.value = ''
                    if (file) void enable(file)
                  }}
                />
              </div>
              {error && (
                <p role="alert" className="ai-alert">
                  {error}
                </p>
              )}
              <p className="ai-small">
                Chỉ dùng tệp GGUF từ nguồn tin cậy. Trình duyệt có thể giữ mô hình trong bộ nhớ đệm. Khi
                mở lại trang, hãy bật lại AI. Chấm bằng CPU có thể mất vài phút hoặc lâu hơn cho mỗi
                bài.
              </p>
            </>
          )}
          <div className="ai-privacy">
            <LockKeyhole size={16} />{' '}
            <span>
              Bài viết và nhận xét được lưu trong trình duyệt. Chỉ bước tải mô hình cần kết nối mạng khi
              chưa có tệp trên máy.
            </span>
          </div>
        </section>
        <section className="panel ai-topics">
          <h2>
            <SquarePen /> Đề viết trọn bài
          </h2>
          {reports.map((l, i) => (
            <a href={'#tap/' + l.id} key={l.id}>
              <b>0{i + 1}</b>
              <span>{l.title.split(' · ').at(-1)}</span>
              <ArrowRight size={16} />
            </a>
          ))}
        </section>
      </div>
      <section className="panel ai-about">
        <h2>Đọc kết quả chấm</h2>
        <p>
          Chỉ bài viết trọn vẹn có dữ liệu đề và đủ bốn nhận định kèm dẫn chứng mới có band ước lượng
          phục vụ học tập. Bốn tiêu chí có trọng số bằng nhau. Điểm trung bình được làm tròn đến 0,5
          band gần nhất, làm tròn lên khi ở giữa.
        </p>
        <p>
          Câu và đoạn riêng chỉ nhận góp ý. Bộ đếm tính các từ ghép có gạch nối, số thập phân và tỷ lệ
          phần trăm liền nhau là một từ. Hãy kiểm tra lại dẫn chứng và số liệu với đề bài vì AI có thể
          sai. {calibration}
        </p>
        <a className="text" href={rubricUrl} target="_blank" rel="noreferrer">
          {rubricVersion} ↗
        </a>
      </section>
    </div>
  )
}

function download(lesson: CourseLesson, index: number, answer: string, excerpt = false) {
  const text = handoff(submission(lesson, index, answer, excerpt))
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }))
  link.download = 'Task-1-' + lesson.id + '-' + (index + 1) + '.txt'
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 5000)
}

type Props = {
  lesson: CourseLesson
  index: number
  answer?: string
  result?: Assessment
  excerpt?: boolean
}
export function GradePanel({ lesson, index, answer, result, excerpt }: Props) {
  const { model, loading, jobs, grade, cancel } = useAssessor()
  const id = lesson.id + '-' + index
  const job = jobs[id]
  const href = '#cham-ai/' + lesson.id
  const report = lesson.tasks[index].report && !excerpt
  if (!answer)
    return (
      <div className="ai-short">
        <Sparkles size={16} />
        <a href={href}>
          {model ? 'Tự động chấm khi nộp' : loading ? 'Đang bật AI…' : 'Bật chấm AI'}
          {report ? ' · 4 tiêu chí Task 1' : ' · Góp ý cách viết'}
        </a>
      </div>
    )
  return (
    <div className="ai-response">
      <div className="ai-toolbar">
        <a href={href}>
          <Sparkles size={16} /> Chấm AI
        </a>
        {job && !job.failed ? (
          <button className="text" onClick={() => cancel(id)}>
            Hủy chấm
          </button>
        ) : model ? (
          <button className="text" onClick={() => grade(lesson, index, answer, excerpt)}>
            {result || job?.failed ? 'Chấm lại' : 'Chấm bài này'}
          </button>
        ) : (
          <a href={href} className="text">
            {loading ? 'Đang bật AI…' : 'Bật chấm AI'} <ArrowRight />
          </a>
        )}
      </div>
      {job ? (
        <div role="status" className={job.failed ? 'ai-alert' : 'ai-wait'}>
          {!job.failed && <Spinner />}
          {job.label}
          {!job.failed && <Elapsed started={job.started} />}
        </div>
      ) : (
        !result && (
          <p className="ai-small">
            {report ? 'Nhận góp ý và band Task 1 tham khảo.' : 'Nhận góp ý riêng cho phần đang luyện.'}{' '}
            Bạn có thể tải đề, dữ liệu và bài viết để gửi vào ChatGPT.
          </p>
        )
      )}
      {job && !job.failed && (
        <p className="ai-small">
          Bạn có thể chuyển sang bài khác trong khóa học. Giữ thẻ này mở cho đến khi chấm xong.
        </p>
      )}
      {result && <Report result={result} answer={answer} report={report} />}
      <button className="text ai-export" onClick={() => download(lesson, index, answer, excerpt)}>
        <Download /> Tải đề và bài làm (.txt)
      </button>
    </div>
  )
}

function Report({ result, answer, report }: { result: Assessment; answer: string; report?: boolean }) {
  const { score, ratings, edits, priorities, practice } = result
  return (
    <div className="ai-report">
      {score ? (
        <div className="ai-score">
          <b>{score.band.toFixed(1)}</b>
          <div>
            Band ước lượng phục vụ học tập
            <small>
              Task 1 · Trung bình {score.raw} · {result.wordCount} từ
            </small>
          </div>
        </div>
      ) : (
        <p className="ai-small">
          {report
            ? 'Chưa đủ dẫn chứng cho cả bốn tiêu chí để tính band.'
            : 'Luyện viết từng phần · Chỉ nhận xét, không tính band.'}
        </p>
      )}
      <p>{result.summary}</p>
      {ratings.map((r) => (
        <details className="ai-detail" key={r.code}>
          <summary>
            <span>
              {r.code} · {names[r.code]}
            </span>
            <b>{r.band}</b>
          </summary>
          <small lang="en">{criteria[r.code]}</small>
          <blockquote lang="en">{r.quote}</blockquote>
          <p>{r.comment}</p>
          <p>
            <b>Gợi ý</b> · {r.next}
          </p>
        </details>
      ))}
      {edits.length > 0 && (
        <>
          <h4>Đối chiếu câu viết</h4>
          {edits.map((e) => (
            <div key={e.start} className="ai-edit">
              <b>
                {
                  { confirmed: 'Lỗi cần sửa', optional: 'Gợi ý diễn đạt', clarify: 'Cần làm rõ' }[
                    e.status
                  ]
                }
              </b>
              <small>
                {' '}
                · Đoạn{' '}
                {
                  answer
                    .slice(0, e.start)
                    .trimStart()
                    .split(/\n\s*\n/).length
                }
              </small>
              <p lang="en">
                <del>{e.original}</del> → <ins>{e.replacement || '∅'}</ins>
              </p>
              <p>{e.reason}</p>
            </div>
          ))}
          {edits.some((e) => e.status === 'confirmed') && (
            <details className="ai-detail">
              <summary>Bản sửa tối thiểu</summary>
              <p className="ai-clean" lang="en">
                {corrected(answer, edits)}
              </p>
            </details>
          )}
        </>
      )}
      {priorities.length > 0 && (
        <>
          <h4>Ưu tiên khi viết lại</h4>
          <ol>
            {priorities.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </>
      )}
      {practice.length > 0 && (
        <>
          <h4>Bài luyện theo lỗi</h4>
          <ol lang="en">
            {practice.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </>
      )}
      <div className="ai-small">
        {result.model} · {result.rubric}
        <br />
        AI có thể sai. {calibration}
      </div>
    </div>
  )
}
