import { useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  CalendarDays,
  Check,
  ChevronRight,
  CircleCheck,
  ClipboardList,
  LockKeyhole,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react'
import { chapters, lessons, twoDigits } from './catalog'
import {
  assigned,
  assignmentLink,
  formatDue,
  statsFor,
  validate,
  type Classroom,
} from './classroom'
import {
  meetingStep,
  members,
  planOf,
  tally,
  homeworkTally,
  meetingLink,
  lessonById,
  type Meeting,
} from './schedule'
import { ClassAccess, type Enrollment } from './Enrollment'
import type { Store } from './progress'
import { useSchool } from './school'

export function SessionPlan({
  id,
  store,
  enrollment,
}: {
  id?: string
  store: Store
  enrollment: Enrollment
}) {
  const school = useSchool()
  const plan = planOf(school)
  const rows = plan.map((m) => ({ ...m, ...tally(m.lessons, enrollment.steps) }))
  const open = (key: string) => !school.closed.includes(key)
  const active =
    rows.find((m) => m.id === id) ??
    rows.find((m) =>
      m.lessons.some((key) => open(key) && tally([key], enrollment.steps).percent < 100),
    ) ??
    rows[0]
  const detail = active ? members(active) : []
  const work = assigned(school).filter((h) => active?.lessons.includes(h.lesson))
  const next = detail.find((l) => open(l.id) && tally([l.id], enrollment.steps).percent < 100)
  const complete = rows.filter((r) => r.percent === 100).length
  return (
    <div className="admin-page session-page">
      <div className="session-heading">
        <div>
          <small>IELTS WITH HCT · ACADEMIC WRITING</small>
          <h1>Lớp học của tôi</h1>
        </div>
        <span>
          <CircleCheck />
          {complete}/{plan.length} buổi đã hoàn thành
        </span>
      </div>
      {!document.querySelector('meta[name="hct-offline"]') && (
        <ClassAccess enrollment={enrollment} />
      )}
      {!active ? (
        <div className="panel hw-empty">Giáo viên chưa xếp lịch học.</div>
      ) : (
        <div className="schedule-layout">
          <nav className="panel session-index" aria-label="Danh sách buổi học">
            {rows.map((m, i) => (
              <a
                key={m.id}
                href={meetingLink(m)}
                aria-current={m === active ? 'step' : undefined}
                ref={(node) => {
                  if (node && m === active) {
                    const list = node.parentElement!
                    if (
                      node.offsetTop < list.scrollTop ||
                      node.offsetTop + node.offsetHeight > list.scrollTop + list.clientHeight
                    )
                      list.scrollTop = node.offsetTop
                  }
                }}
              >
                <span>{m.percent === 100 ? <Check /> : twoDigits(i + 1)}</span>
                <div>
                  <b>{m.title}</b>
                  <small>
                    {m.date ? formatDue(m.date) : m.lessons.length + ' bài'} · {m.percent}%
                  </small>
                </div>
                <ChevronRight />
              </a>
            ))}
          </nav>
          <div className="session-detail">
            <div
              className="session-lead"
              style={{ '--progress': active.percent + '%' } as React.CSSProperties}
            >
              <div>
                <small>
                  BUỔI {twoDigits(rows.indexOf(active) + 1)}{' '}
                  {active.date && ' · ' + formatDue(active.date)}
                </small>
                <h2>{active.title}</h2>
                <div>
                  {active.read}/{active.theory} mục lý thuyết · {active.submitted}/
                  {active.questions} câu
                </div>
              </div>
              <strong>{active.percent}%</strong>
            </div>
            <div className="panel session-content">
              <div className="between-row">
                <h3>Nội dung buổi học</h3>
                {next && (
                  <a className="text" href={meetingStep(active, next, enrollment.steps)}>
                    {active.count ? 'Học tiếp' : 'Bắt đầu'}
                    <ArrowRight />
                  </a>
                )}
              </div>
              {detail.map((l) => {
                const stat = tally([l.id], enrollment.steps),
                  homework = homeworkTally(l, enrollment.steps),
                  locked = !open(l.id)
                return (
                  <a
                    key={l.id}
                    className="session-item"
                    href={locked ? undefined : meetingStep(active, l, enrollment.steps)}
                    aria-disabled={locked}
                  >
                    <span>
                      {stat.percent === 100 ? <CircleCheck /> : null}
                      {l.lessonLabel}
                    </span>
                    <div>
                      <b>{l.title}</b>
                      <small>
                        {locked
                          ? 'Bài đang đóng'
                          : stat.read +
                            '/' +
                            stat.theory +
                            ' mục lý thuyết · ' +
                            stat.submitted +
                            '/' +
                            stat.questions +
                            ' câu đã nộp · Homework ' +
                            homework.submitted +
                            '/' +
                            homework.total}
                      </small>
                    </div>
                    {locked ? (
                      <LockKeyhole />
                    ) : (
                      <>
                        <b>{stat.percent}%</b>
                        <ChevronRight />
                      </>
                    )}
                  </a>
                )
              })}
              {work.length > 0 && <h3 className="assigned-title">Homework</h3>}
              {work.map((h) => (
                <a
                  className="session-item"
                  key={h.id}
                  href={assignmentLink(h, statsFor(h, store.progress).question)}
                >
                  <ClipboardList />
                  <div>
                    <b>{h.title}</b>
                    <small>{formatDue(h.due)}</small>
                  </div>
                  <ChevronRight />
                </a>
              ))}
              <small>
                Tiến độ buổi học gồm lý thuyết và bài tập trên lớp. Homework được theo dõi riêng.
              </small>
            </div>
            <div className="session-switch">
              <label>
                <CalendarDays />
                <select
                  value={active.id}
                  aria-label="Chuyển buổi học"
                  onChange={(e) => (location.hash = '#buoi-hoc/' + e.target.value)}
                >
                  {rows.map((m, i) => (
                    <option key={m.id} value={m.id}>
                      Buổi {twoDigits(i + 1)} · {m.title}
                    </option>
                  ))}
                </select>
              </label>
              {rows.indexOf(active) < rows.length - 1 && (
                <a className="text" href={meetingLink(rows[rows.indexOf(active) + 1])}>
                  Buổi sau
                  <ArrowRight />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function moved<T>(items: T[], from: number, by: number) {
  const list = items.slice()
  list.splice(from + by, 0, ...list.splice(from, 1))
  return list
}

export function Planner({
  data,
  change,
  editing,
  edit,
}: {
  data: Classroom
  change: (c: Classroom) => void
  editing?: Meeting
  edit: (m?: Meeting) => void
}) {
  const plan = planOf(data)
  const [message, notify] = useState('')
  function apply(schedule: Meeting[]) {
    try {
      change(validate({ ...data, schedule }))
      edit()
      notify('')
    } catch (e) {
      notify((e as Error).message)
    }
  }
  const m = editing
  if (m) {
    const used = plan.filter((v) => v.id !== m.id).flatMap((v) => v.lessons)
    const selectable = lessons.filter((l) => !used.includes(l.id))
    const existing = plan.some((v) => v.id === m.id)
    return (
      <form
        className="assignment-editor"
        onSubmit={(e) => {
          e.preventDefault()
          apply(existing ? plan.map((v) => (v.id === m.id ? m : v)) : [...plan, m])
        }}
      >
        <div className="between-row">
          <h3>{existing ? 'Chỉnh sửa buổi học' : 'Thêm buổi học'}</h3>
          <button
            type="button"
            className="text"
            onClick={() => {
              edit()
              notify('')
            }}
          >
            Hủy
          </button>
        </div>
        <label>
          Tên buổi học
          <input
            maxLength={110}
            required
            value={m.title}
            onChange={(e) => edit({ ...m, title: e.target.value })}
          />
        </label>
        <label>
          Ngày học (tùy chọn)
          <input
            type="date"
            value={m.date}
            onChange={(e) => edit({ ...m, date: e.target.value })}
          />
        </label>
        <h3>Thứ tự bài học · {m.lessons.length}</h3>
        <div>
          {m.lessons.map((key, i) => (
            <div key={key} className="plan-row">
              <div>{lessonById.get(key)?.numberedTitle}</div>
              <Order
                index={i}
                size={m.lessons.length}
                move={(by) => edit({ ...m, lessons: moved(m.lessons, i, by) })}
              />
              <button
                className="icon"
                type="button"
                aria-label={'Bỏ bài ' + (i + 1)}
                onClick={() => edit({ ...m, lessons: m.lessons.filter((id) => id !== key) })}
              >
                <Trash2 />
              </button>
            </div>
          ))}
        </div>
        <label>
          Thêm bài vào buổi
          <select
            value=""
            onChange={(e) => {
              if (e.target.value) edit({ ...m, lessons: [...m.lessons, e.target.value] })
            }}
          >
            <option value="">Chọn bài chưa xếp lịch…</option>
            {chapters.map((c, i) => {
              const choices = selectable.filter(
                (l) => l.chapterIndex === i && !m.lessons.includes(l.id),
              )
              return (
                choices.length > 0 && (
                  <optgroup key={i} label={twoDigits(i + 1) + ' · ' + c.title}>
                    {choices.map((l) => (
                      <option key={l.id} value={l.id}>
                        {l.numberedTitle}
                      </option>
                    ))}
                  </optgroup>
                )
              )
            })}
          </select>
        </label>
        <small>
          Để chuyển bài, bỏ bài khỏi buổi cũ và áp dụng trước khi thêm vào buổi mới. Thay đổi lịch
          không xóa tiến độ.
        </small>
        {message && <p role="alert">{message}</p>}
        <button className="primary" disabled={!m.lessons.length}>
          <Check />
          Áp dụng
        </button>
      </form>
    )
  }
  return (
    <>
      <div className="manager-label">
        <div>
          <h3>Lịch dạy · {plan.length} buổi</h3>
          <small>
            {plan.flatMap((m) => m.lessons).length}/{lessons.length} bài đã xếp lịch · Tên và ngày
            học sẽ công khai
          </small>
        </div>
        <button
          className="primary"
          onClick={() => edit({ id: crypto.randomUUID(), date: '', title: '', lessons: [] })}
        >
          <Plus />
          Thêm buổi
        </button>
      </div>
      {plan.map((m, i) => (
        <div key={m.id} className="plan-row">
          <span>{twoDigits(i + 1)}</span>
          <div>
            <b>{m.title}</b>
            <small>
              {m.date ? formatDue(m.date) : 'Chưa đặt ngày'} · {m.lessons.length} bài ·{' '}
              {m.lessons.filter((id) => !data.closed.includes(id)).length} đang mở
            </small>
            <details>
              <summary>Xem các bài</summary>
              {members(m).map((l) => (
                <small key={l.id}>{l.numberedTitle}</small>
              ))}
            </details>
          </div>
          <Order index={i} size={plan.length} move={(by) => apply(moved(plan, i, by))} />
          <button className="icon" aria-label={'Sửa buổi ' + (i + 1)} onClick={() => edit(m)}>
            <Pencil />
          </button>
          <button
            className="icon"
            aria-label={'Xóa buổi ' + (i + 1)}
            onClick={() => {
              if (confirm('Bỏ buổi này khỏi lịch? Bài học và tiến độ sẽ được giữ lại.'))
                apply(plan.filter((v) => v.id !== m.id))
            }}
          >
            <Trash2 />
          </button>
        </div>
      ))}
    </>
  )
}
function Order({ index, size, move }: { index: number; size: number; move: (by: number) => void }) {
  return (
    <>
      <button
        type="button"
        className="icon"
        aria-label={'Đưa mục ' + (index + 1) + ' lên'}
        disabled={!index}
        onClick={() => move(-1)}
      >
        <ArrowUp />
      </button>
      <button
        type="button"
        className="icon"
        aria-label={'Đưa mục ' + (index + 1) + ' xuống'}
        disabled={index === size - 1}
        onClick={() => move(1)}
      >
        <ArrowDown />
      </button>
    </>
  )
}
