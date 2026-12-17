import { GrammarPanel } from './grammar/GrammarPanel'
import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Eye } from 'lucide-react'
import {
  activityKey,
  activityQuestions,
  skillHomework,
  activityLink,
  begin,
  isComplete,
  type Activity,
  type SkillBank,
} from './skillBank'
import { twoDigits } from './catalog'
import { PresentButton, usePresentation } from './Presentation'
import type { Store } from './progress'

function Directory({ bank }: { bank: SkillBank }) {
  return (
    <>
      <h1>{bank.title}</h1>
      {(['lesson', 'exam'] as const).map((mode) => {
        const items = bank.activities.filter((a) => a.mode === mode)
        if (!items.length) return null
        return (
          <section key={mode}>
            <div className="section-title">
              <h2>{mode === 'lesson' ? 'Lộ trình học' : 'Luyện thi'}</h2>
            </div>
            <div className="paper-history">
              {items.map((a, i) => (
                <a key={a.id} href={activityLink(bank, a)}>
                  <span>
                    <small>
                      {a.mode === 'exam' ? a.minutes + ' phút' : 'Lesson ' + twoDigits(i + 1)}
                    </small>
                    <b>{a.title}</b>
                  </span>
                  <ArrowRight />
                </a>
              ))}
            </div>
          </section>
        )
      })}
    </>
  )
}
function ActivityRoom({ bank, a, store }: { bank: SkillBank; a: Activity; store: Store }) {
  const back = a.mode === 'homework' ? '#homework' : activityLink(bank)
  const backLabel = a.mode === 'homework' ? 'Về Homework' : 'Danh sách bài · ' + bank.title
  const mode = usePresentation(a.mode === 'lesson')
  const [preview, set] = useState<number[]>([])
  const [now, tick] = useState(Date.now)
  const key = activityKey(bank, a)
  const drafts = store.progress.skills
  const current = drafts?.[key]
  const attempt = current ?? begin(a, now)
  const save = (record: typeof attempt) => store.update({ skills: { ...drafts, [key]: record } })
  const done = isComplete(attempt, now)
  useEffect(() => {
    if (!current?.deadline || done) return
    const timer = window.setInterval(() => tick(Date.now()), 500)
    return () => clearInterval(timer)
  }, [current?.deadline, done])
  if (!current && a.mode === 'exam')
    return (
      <div className="paper-head">
        <div>
          <h1>{a.title}</h1>
          <p>
            {a.minutes} phút · {a.questions.length} câu
          </p>
          <button
            className="start"
            onClick={() => {
              const start = Date.now()
              tick(start)
              save(begin(a, start))
            }}
          >
            Bắt đầu <ArrowRight />
          </button>
        </div>
      </div>
    )
  const m = a.material
  const remaining = attempt.deadline ? Math.max(0, Math.ceil((attempt.deadline - now) / 1000)) : 0
  return (
    <div className={'skill-room' + (mode.presenting ? ' projected' : '')}>
      <div className="between-row">
        <a className="text" href={back} onClick={mode.presenting ? mode.toggle : undefined}>
          <ArrowLeft />
          {backLabel}
        </a>
        {a.mode === 'lesson' ? (
          <PresentButton mode={mode} />
        ) : a.mode === 'homework' ? (
          <b>{done ? 'Đã nộp' : 'Homework'}</b>
        ) : (
          <b>
            {done
              ? 'Đã nộp'
              : twoDigits(Math.floor(remaining / 60)) + ':' + twoDigits(remaining % 60)}
          </b>
        )}
      </div>
      <div className="section-title">
        <h2>{a.title}</h2>
      </div>
      <div className="exam-columns">
        <section className="exam-sheet">
          {a.mode === 'lesson' && (
            <div className="exam-why">
              <b>{a.rule}</b>
              <p>{a.explanation}</p>
            </div>
          )}
          {a.mode === 'lesson' && a.grammar && (
            <>
              <h3>Ngữ pháp · {a.grammar.title}</h3>
              <GrammarPanel grammar={a.grammar} />
            </>
          )}
          {m.kind === 'recording' ? (
            <>
              <audio controls src={m.src} preload="metadata" />
              {(a.mode === 'lesson' || done) && <p className="essay-text">{m.transcript}</p>}
            </>
          ) : (
            <p className="essay-text" lang="en">
              {m.text}
            </p>
          )}
          {m.kind === 'cue' && (
            <ul>
              {m.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          )}
        </section>
        <section className="exam-sheet">
          {activityQuestions(a).map((q, i) => (
            <div key={i}>
              <b>
                {i + 1}. {q.prompt}
              </b>
              {!mode.presenting && (
                <textarea
                  aria-label={'Câu ' + (i + 1)}
                  lang="en"
                  disabled={done}
                  value={attempt.answers[i] ?? ''}
                  onChange={(e) => {
                    if (isComplete(attempt, Date.now())) return
                    const answers = attempt.answers.slice()
                    answers[i] = e.target.value
                    save({ ...attempt, answers })
                  }}
                />
              )}
              {a.mode !== 'exam' && (
                <button
                  className="text"
                  onClick={() =>
                    set(preview.includes(i) ? preview.filter((n) => n !== i) : [...preview, i])
                  }
                >
                  <Eye />
                  Đáp án
                </button>
              )}
              {((done && !mode.presenting) || preview.includes(i)) && (
                <div className="exam-why">
                  <b>{q.answer}</b>
                  <p>{q.why}</p>
                </div>
              )}
            </div>
          ))}
          {!mode.presenting && (
            <button
              className="primary"
              onClick={() => {
                set([])
                save(done ? begin(a, Date.now()) : { ...attempt, submitted: true })
              }}
            >
              {done ? 'Làm lại' : 'Nộp bài'}
            </button>
          )}
        </section>
      </div>
      {a.mode !== 'exam' && !mode.presenting && (
        <div className="step-navigation">
          <a href={back} className="secondary">
            <ArrowLeft />
            {backLabel}
          </a>
        </div>
      )}
    </div>
  )
}
export default function SkillRoom({
  bank,
  id,
  store,
  atHome = false,
}: {
  bank: SkillBank
  id?: string
  atHome?: boolean
  store: Store
}) {
  const activity = atHome
    ? skillHomework([bank]).find((s) => s.activity.id === id)?.activity
    : bank.activities.find((a) => a.id === id)
  if (atHome && !activity)
    return (
      <a href="#homework" className="secondary">
        Về Homework
      </a>
    )
  return activity ? (
    <ActivityRoom key={activityKey(bank, activity)} bank={bank} a={activity} store={store} />
  ) : (
    <Directory bank={bank} />
  )
}
