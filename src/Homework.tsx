import { useState } from 'react'
import { ArrowRight, ClipboardCheck, CalendarDays, Download, Clock, ChevronRight } from 'lucide-react'
import { answerKey, lessons } from './course'
import { paths, indices, tabLink } from './path'
import type { Store } from './progress'
import { assigned, assignmentLink, formatDue, statsFor, type Assignment } from './classroom'
import { useSchool } from './school'
import { questionText } from './book/program'

export function DownloadAnswers({ assignment: h, store }: { assignment: Assignment; store: Store }) {
  const l = lessons.find((l) => l.id === h.lesson)!
  const block = paths[l.id][h.tab]
  function save() {
    const data = [
      h.title,
      store.progress.name,
      l.numberedTitle,
      block.title,
      ...indices(block.range!).map((i, n) => {
        const answer = store.progress.answers[answerKey(l.id, i)]
        return [
          'Câu ' + (n + 1) + ' · ' + questionText(l.id, i, l.tasks[i]),
          answer?.analysis,
          answer?.submitted,
        ]
          .filter(Boolean)
          .join('\n')
      }),
    ].join('\n\n')
    const url = URL.createObjectURL(new Blob(['\uFEFF', data], { type: 'text/plain;charset=utf-8' }))
    const a = document.createElement('a')
    a.href = url
    a.download = 'HCT-' + h.lesson + '-' + (h.tab + 1) + '.txt'
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 3000)
  }
  return (
    <button className="secondary" onClick={save}>
      <Download />
      Tải bài làm
    </button>
  )
}
export function Homework({ store }: { store: Store }) {
  const school = useSchool()
  const work = assigned(school)
    .map((h) => ({ h, ...statsFor(h, store.progress) }))
    .sort((a, b) => (a.h.due || 'z').localeCompare(b.h.due || 'z'))
  const [filter, set] = useState('Tất cả')
  const filtered = work.filter((w) => filter === 'Tất cả' || w.complete === (filter === 'Đã làm'))
  const practice = lessons
    .filter((l) => !school.closed.includes(l.id))
    .flatMap((l) =>
      paths[l.id].flatMap((b, i) =>
        b.range && b.title.startsWith('Bài tập về nhà') ? [{ l, b, i }] : [],
      ),
    )
  return (
    <div className="homework-page">
      <div className="homework-head">
        <div>
          <small>IELTS WITH HCT</small>
          <h1>Homework</h1>
          <span>
            {work.filter((t) => t.complete).length} / {work.length} bài đã làm
          </span>
        </div>
        <ClipboardCheck />
      </div>
      {work.length > 0 && (
        <div className="group-picker">
          {['Tất cả', 'Cần làm', 'Đã làm'].map((s) => (
            <button key={s} aria-pressed={filter === s} onClick={() => set(s)}>
              {s}
            </button>
          ))}
        </div>
      )}
      {!work.length && (
        <p className="panel hw-empty">
          Chưa có bài giáo viên giao.{practice.length > 0 && ' Bạn có thể chọn một chủ đề để tự luyện.'}
        </p>
      )}
      {work.length > 0 && !filtered.length && (
        <p className="panel hw-empty">
          {filter === 'Đã làm'
            ? 'Bạn chưa hoàn thành bài giao nào.'
            : 'Bạn đã hoàn thành tất cả bài được giao.'}
        </p>
      )}
      {filtered.map(({ h, complete, late, question, done, total }) => (
        <section className="panel hw-row" key={h.id}>
          <div className="between-row">
            <span className={'hw-state ' + (complete ? 'done' : late ? 'late' : '')}>
              {complete ? <ClipboardCheck /> : <Clock />}
              {complete ? 'Đã làm' : late ? 'Quá hạn' : 'Cần làm'}
            </span>
            <span>
              <CalendarDays />
              {formatDue(h.due)}
            </span>
          </div>
          <h3>{h.title}</h3>
          <small>{lessons.find((l) => l.id === h.lesson)?.numberedTitle}</small>
          <p>{h.instructions}</p>
          <div className="hw-meter">
            <progress aria-label="Số câu đã nộp" value={done} max={total} />
            <small>
              {done}/{total} câu
            </small>
          </div>
          <div className="hw-buttons">
            {complete && <DownloadAnswers assignment={h} store={store} />}
            <a className="primary" href={assignmentLink(h, question)}>
              {complete ? 'Xem lại' : done ? 'Tiếp tục' : 'Làm bài'}
              <ArrowRight />
            </a>
          </div>
        </section>
      ))}
      {practice.length > 0 && (
        <>
          <h2>Tự luyện</h2>
          <div className="hw-extras">
            {practice.map(({ l, b, i }) => (
              <a key={l.id + '-' + i} href={tabLink(l.id, i)}>
                <span>
                  <small>
                    {l.lessonLabel} · {l.chapter.title} · {indices(b.range!).length} câu
                  </small>
                  {l.title}
                </span>
                <ChevronRight />
              </a>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
