import { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  Headphones,
  Lightbulb,
  Mic,
  NotebookPen,
  PenLine,
  Search,
} from 'lucide-react'
import { PresentButton, useSlideKeys, type Presentation } from '../Presentation'
import { recordDay, type Store } from '../progress'
import { course, label, matching } from './index'
import { correct, stages, url, type Lesson, type UnitLog } from './model'
import { ExamPractice, Listen, Questions, type Save } from './Activities'
import { Books } from './Figures'
import './course.css'

const skills = { Speaking: Mic, Listening: Headphones, Reading: BookOpen, Writing: PenLine }
const titles = ['Lý thuyết', 'Bài tập', 'Luyện thi']
type Overview = ReturnType<typeof course>
type Entry = Overview['list'][number]

function Directory({ data }: { data: Overview }) {
  const [search, find] = useState('')
  const [skill, filter] = useState('')
  const [phase, choose] = useState('')
  const ids = matching(search).map((l) => l.id)
  const items = data.list.filter(
    (l) =>
      ids.includes(l.id) &&
      (!skill || l.exam.skill === skill) &&
      (!phase || phase === (l.state.pc === 100 ? 'done' : l.state.started ? 'current' : 'new')),
  )
  const resume = data.active ?? data.list.find((l) => l.state.next !== -1)
  return (
    <div className="gc gc-index">
      <section className="gc-hero">
        <div>
          <span className="gc-kicker">
            <BookOpen size={17} /> COLLINS · 20 LESSON
          </span>
          <h1>
            Grammar <span>for IELTS</span>
          </h1>
          <p>Học ngữ pháp theo chủ đề và áp dụng vào 4 kỹ năng IELTS.</p>
          <div className="gc-course-progress">
            <progress max="100" value={data.pc} aria-label="Tiến độ Grammar" />
            <span>
              {data.pc}% · {data.complete}/20 lesson
            </span>
          </div>
          {resume && (
            <a className="gc-start" href={resume.href}>
              {data.active ? 'Tiếp tục' : 'Bắt đầu'} {label(resume.id)} <ArrowRight size={17} />
            </a>
          )}
        </div>
        <Books />
      </section>
      <div className="gc-toolbar">
        <h2>
          Lộ trình học <small>{items.length}</small>
        </h2>
        <label>
          <Search size={17} />
          <input
            type="search"
            value={search}
            onChange={(e) => find(e.target.value)}
            placeholder="Tìm bài, cấu trúc…"
            aria-label="Tìm trong Grammar"
          />
        </label>
        <select value={skill} aria-label="Kỹ năng" onChange={(e) => filter(e.target.value)}>
          <option value="">Tất cả kỹ năng</option>
          {Object.keys(skills).map((k) => (
            <option key={k}>{k}</option>
          ))}
        </select>
        <select value={phase} aria-label="Trạng thái" onChange={(e) => choose(e.target.value)}>
          <option value="">Tiến độ</option>
          <option value="new">Chưa học</option>
          <option value="current">Đang học</option>
          <option value="done">Hoàn thành</option>
        </select>
      </div>
      {!items.length && (
        <p>
          Không có lesson phù hợp.{' '}
          <button
            className="gc-eye"
            onClick={() => {
              filter('')
              choose('')
              find('')
            }}
          >
            Xóa bộ lọc
          </button>
        </p>
      )}
      <div className="gc-catalog">
        {items.map((l) => {
          const Icon = skills[l.exam.skill]
          return (
            <a className="gc-card" href={l.href} key={l.id}>
              <div className="gc-line">
                <b>{label(l.id)}</b>
                <span data-skill={l.exam.skill}>
                  <Icon size={14} />
                  {l.exam.skill}
                </span>
              </div>
              <h3>{l.title}</h3>
              <p>{l.focus}</p>
              <div className="gc-line gc-topic">
                <span>{l.topic}</span>
                <ChevronRight size={18} />
              </div>
              <div className="gc-line">
                <progress max="100" value={l.state.pc} aria-label={'Tiến độ ' + label(l.id)} />
                <small>
                  {l.state.pc === 100 ? (
                    <Check aria-label="Hoàn thành" size={17} />
                  ) : (
                    l.state.pc + '%'
                  )}
                </small>
              </div>
            </a>
          )
        })}
      </div>
      <p className="gc-credit">
        Biên soạn theo Collins Grammar for IELTS · Fiona Aish &amp; Jo Tomlinson
      </p>
    </div>
  )
}

function Theory({ entry }: { entry: Lesson }) {
  return (
    <>
      <div className="gc-rules">
        {entry.rules.map(([heading, form, note, example, advanced], i) => (
          <article key={heading}>
            <div className="gc-line">
              <b>{i + 1}</b>
              <h3>{heading}</h3>
              {advanced && <small>Nâng cao</small>}
            </div>
            <strong>{form}</strong>
            <p>{note}</p>
            <div lang="en">
              {example
                .split(/[\[\]]/)
                .map((part, j) => (j % 2 ? <mark key={j}>{part}</mark> : part))}
            </div>
          </article>
        ))}
      </div>
      <div className="gc-tip">
        <Lightbulb size={21} />
        <span>
          <b>Mẹo IELTS</b> {entry.tip}
        </span>
      </div>
    </>
  )
}

function Unit({
  entry: l,
  applied,
  stage,
  store,
  mode,
}: {
  entry: Entry
  applied: boolean
  stage: number
  store: Store
  mode: Presentation
}) {
  const { progress: p, update } = store
  const teaching = mode.presenting
  const [sample, setSample] = useState<UnitLog>({})
  const unit = teaching ? sample : (p.grammar?.units?.[l.id] ?? {})
  const core = stage === 1 && !applied
  const next = stage === 2 ? '#grammar' : core ? url(l.id, 1, true) : url(l.id, stage + 1)
  const prev = stage === 0 ? '#grammar' : applied ? url(l.id, 1) : url(l.id, stage - 1, stage === 2)
  useSlideKeys(teaching, prev, next)
  const saveUnit = (changes: UnitLog, submitted = false) => {
    const edited = { ...unit, ...changes }
    if (teaching) {
      setSample(edited)
      return
    }
    update({
      grammar: { last: l.id, units: { ...p.grammar?.units, [l.id]: edited } },
      ...(submitted ? { dates: recordDay(p.dates) } : {}),
    })
  }
  const save: Save = (key, response) =>
    saveUnit({ responses: { ...unit.responses, [key]: response } }, response.sent)
  const Skill = skills[l.exam.skill]
  const { pc, done, counts } = l.state
  const icons = [BookOpen, NotebookPen, Skill]
  const exercises = l.drills.flatMap((d) => d.questions)
  const work = l.application
  const questions = [...exercises, ...work.questions]
  const tally = (count: number, total: number) =>
    teaching ? null : (
      <small>
        {count}/{total}
      </small>
    )
  return (
    <div className="gc gc-unit" data-stage={stage} data-lesson={l.id}>
      <div className="gc-line gc-top">
        <a href="#grammar">
          <ArrowLeft size={17} />
          Grammar for IELTS
        </a>
        <PresentButton mode={mode} />
      </div>
      <div className="gc-heading">
        <div>
          <span className="gc-kicker">
            {label(l.id)} · {l.topic}
          </span>
          <h1>{l.title}</h1>
          <p>{l.focus}</p>
        </div>
        {!teaching && (
          <div>
            <b>{pc}%</b>
            <progress value={pc} max={100} aria-label="Tiến độ lesson" />
          </div>
        )}
      </div>
      <nav aria-label="Các phần của lesson">
        {titles.map((name, i) => {
          const Icon = icons[i]
          return (
            <a key={name} href={url(l.id, i)} aria-current={stage === i ? 'step' : undefined}>
              <Icon size={18} />
              <span>
                {name}
                {i === 2 && <em> · {l.exam.skill}</em>}
              </span>
              {!teaching &&
                (counts[i] === done[i] ? (
                  <Check size={17} />
                ) : (
                  <small>
                    {done[i]}/{counts[i]}
                  </small>
                ))}
            </a>
          )
        })}
      </nav>
      {stage === 1 && (
        <div className="gc-switch">
          <a href={url(l.id, 1)} aria-current={core ? 'step' : undefined}>
            Cấu trúc {tally(l.state.coreDone, exercises.length)}
          </a>
          <a href={url(l.id, 1, true)} aria-current={applied ? 'step' : undefined}>
            Vận dụng {tally(done[1] - l.state.coreDone, work.questions.length)}
          </a>
        </div>
      )}
      {stage === 0 ? (
        <Theory entry={l} />
      ) : applied ? (
        <div className="gc-split gc-application">
          <section className="gc-source">
            <small>Vận dụng nâng cao</small>
            <h3>{work.title}</h3>
            <p>{work.tip}</p>
            {work.title.startsWith('Listening') ? (
              <Listen text={work.text} />
            ) : (
              <div className="gc-text" lang="en">
                {work.text}
              </div>
            )}
          </section>
          <Questions
            questions={work.questions}
            offset={exercises.length}
            stage={1}
            log={unit}
            save={save}
            teaching={teaching}
          />
        </div>
      ) : stage === 1 ? (
        <div className="gc-drills">
          {l.drills.map((d, i) => (
            <section key={d.title}>
              <h3>
                {i + 1}. {d.title}
              </h3>
              <Questions
                questions={d.questions}
                stage={stage}
                offset={l.drills.slice(0, i).flatMap((g) => g.questions).length}
                log={unit}
                save={save}
                teaching={teaching}
              />
            </section>
          ))}
        </div>
      ) : (
        <ExamPractice exam={l.exam} log={unit} save={save} teaching={teaching} />
      )}
      {!teaching && stage === 1 && done[1] > 0 && (
        <p className="gc-score">
          Đã nộp {done[1]}/{questions.length} câu ·{' '}
          {
            questions.filter((q, i) => {
              const a = unit.responses?.['1-' + i]
              return a?.sent && correct(q, a.value)
            }).length
          }{' '}
          câu đúng
        </p>
      )}
      {!teaching && stage === 2 && (
        <div className="gc-score">
          {pc === 100 ? (
            'Đã hoàn thành ' + label(l.id)
          ) : (
            <>
              Đã hoàn thành {pc}% ·{' '}
              {l.state.next === 2 ? (
                <span>
                  Đã nộp {done[2]}/{counts[2]} bài luyện thi
                </span>
              ) : (
                <a href={l.href}>Tiếp tục phần {titles[l.state.next].toLowerCase()}</a>
              )}
            </>
          )}
        </div>
      )}
      <footer>
        <a href={prev}>
          <ArrowLeft size={17} />
          {stage === 0
            ? 'Danh sách'
            : applied
              ? 'Cấu trúc'
              : stage === 2
                ? 'Vận dụng'
                : 'Lý thuyết'}
        </a>
        <a
          className="gc-submit"
          href={next}
          onClick={() => {
            if (!teaching && stage === 0 && !unit.read) saveUnit({ read: true })
          }}
        >
          {!teaching && stage === 0 && !unit.read
            ? 'Đã học · Làm bài tập'
            : stage === 2
              ? 'Về danh sách bài'
              : core
                ? 'Vận dụng'
                : titles[stage + 1]}
          <ArrowRight size={17} />
        </a>
      </footer>
    </div>
  )
}
export default function GrammarCourse({
  store,
  id,
  stage,
  applied,
  mode,
}: {
  store: Store
  id?: string
  applied: boolean
  stage?: string
  mode: Presentation
}) {
  const data = course(store.progress.grammar)
  const entry = data.list.find((l) => String(l.id) === id)
  const index = Math.max(0, stages.indexOf(stage ?? ''))
  return entry ? (
    <Unit
      applied={index === 1 && applied}
      key={[id, index, applied, mode.presenting].join('-')}
      entry={entry}
      stage={index}
      store={store}
      mode={mode}
    />
  ) : (
    <Directory data={data} />
  )
}
