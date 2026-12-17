import { useEffect, useState, type FormEvent } from 'react'
import {
  BookOpen,
  CalendarDays,
  Users,
  ArrowLeft,
  ChevronDown,
  CircleCheck,
  ClipboardList,
  Eye,
  KeyRound,
  LockKeyhole,
  LogOut,
  Pencil,
  Plus,
  Save,
  ShieldCheck,
  Trash2,
  Unlock,
  X,
} from 'lucide-react'
import { isEssayChapter, chapters, lessons, twoDigits } from './catalog'
import { bookUnit, units } from './book/blocks'
import { paths, tabOrder, classQuestionCount, classSlides } from './path'
import { setOpen, validate, formatDue, type Assignment, type Classroom } from './classroom'
import { connect, type AdminSession } from './adminApi'
import { useSchool } from './school'
import { Planner } from './Meetings'
import { StudentManager } from './Roster'
import type { Meeting } from './schedule'

const groups = units
  .map((u, i) => ({
    title: 'Chuyên đề ' + twoDigits(i + 1) + ' · ' + u.name,
    members: lessons.filter((l) => bookUnit(l.chapterIndex) === i),
  }))
  .concat(
    chapters.flatMap((ch, i) =>
      isEssayChapter(i)
        ? [{ title: 'Task 2 · ' + ch.title, members: lessons.filter((l) => l.chapterIndex === i) }]
        : [],
    ),
  )
const errorText = (err: unknown) =>
  err instanceof Error && !(err instanceof TypeError)
    ? err.message
    : 'Không thể kết nối GitHub. Kiểm tra kết nối mạng và thử lại.'

function LessonManager({ data, change }: { data: Classroom; change: (next: Classroom) => void }) {
  const [index, set] = useState(0)
  const { members } = groups[index]
  const ids = members.map((l) => l.id)
  const count = ids.filter((id) => !data.closed.includes(id)).length
  return (
    <>
      <div className="group-picker">
        {groups.map((g, i) => (
          <button key={g.title} aria-pressed={i === index} onClick={() => set(i)}>
            {i < units.length
              ? 'Task 1 · ' + twoDigits(i + 1)
              : 'Task 2 · ' + twoDigits(i + 1 - units.length)}
          </button>
        ))}
      </div>
      <div className="manager-label">
        <div>
          <h3>{groups[index].title}</h3>
          <small>
            Đang mở {count}/{ids.length} bài
          </small>
        </div>
        <div>
          <button
            className="text"
            disabled={!count}
            onClick={() => change(setOpen(data, ids, false))}
          >
            Đóng nhóm
          </button>
          <button
            className="text"
            disabled={count === ids.length}
            onClick={() => change(setOpen(data, ids, true))}
          >
            Mở nhóm
          </button>
        </div>
      </div>
      {chapters.map((chapter, c) => {
        const items = members.filter((l) => l.chapterIndex === c)
        if (!items.length) return null
        return (
          <section className="manage-list" key={c}>
            <h4>{chapter.title}</h4>
            {items.map((l) => {
              const open = !data.closed.includes(l.id)
              return (
                <div key={l.id}>
                  <span>{l.lessonLabel}</span>
                  <div>
                    <b>{l.title}</b>
                    <small>
                      {classSlides[l.id].length} mục · {classQuestionCount(l)} câu trên lớp
                    </small>
                  </div>
                  <button
                    className="availability"
                    role="switch"
                    aria-label={l.numberedTitle}
                    aria-checked={open}
                    onClick={() => change(setOpen(data, [l.id], !open))}
                  >
                    {open ? <Unlock /> : <LockKeyhole />}
                    {open ? 'Mở' : 'Đóng'}
                    <i />
                  </button>
                </div>
              )
            })}
          </section>
        )
      })}
    </>
  )
}

function Editor({
  assignment,
  data,
  close,
  change,
}: {
  assignment: Assignment
  data: Classroom
  close: () => void
  change: (c: Classroom) => void
}) {
  const [form, edit] = useState(assignment)
  const [message, notify] = useState('')
  const tabs = paths[form.lesson]
  function submit(e: FormEvent) {
    e.preventDefault()
    try {
      const others = data.homework.filter((a) => a.id !== form.id)
      change(validate({ ...data, homework: [form, ...others] }))
      close()
    } catch (err) {
      notify(errorText(err))
    }
  }
  return (
    <form className="assignment-editor" onSubmit={submit}>
      <div className="between-row">
        <h3>{data.homework.some((a) => a.id === form.id) ? 'Chỉnh sửa' : 'Giao bài tập'}</h3>
        <button type="button" onClick={close} className="icon" aria-label="Đóng biểu mẫu">
          <X />
        </button>
      </div>
      <label>
        Tên bài giao
        <input
          required
          maxLength={120}
          value={form.title}
          onChange={(e) => edit({ ...form, title: e.target.value })}
          placeholder="Ví dụ · Luyện viết đoạn khái quát"
        />
      </label>
      <label>
        Bài học
        <select
          value={form.lesson}
          onChange={(e) => {
            const lesson = e.target.value
            edit({ ...form, lesson, tab: paths[lesson].findIndex((b) => b.range) })
          }}
        >
          {groups.map((g) => (
            <optgroup key={g.title} label={g.title}>
              {g.members.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.numberedTitle}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>
      <label>
        Nhóm câu hỏi
        <select value={form.tab} onChange={(e) => edit({ ...form, tab: Number(e.target.value) })}>
          {tabOrder(form.lesson).map((i) => {
            const b = tabs[i]
            return (
              b.range && (
                <option key={i} value={i}>
                  {b.title} · {b.range[1] - b.range[0] + 1} câu
                </option>
              )
            )
          })}
        </select>
      </label>
      <label>
        Yêu cầu
        <textarea
          rows={3}
          maxLength={1200}
          value={form.instructions}
          onChange={(e) => edit({ ...form, instructions: e.target.value })}
          placeholder="Hướng dẫn dành cho lớp…"
        />
      </label>
      <label>
        Hạn nộp · 23:59 giờ Việt Nam
        <input
          type="date"
          value={form.due}
          onChange={(e) => edit({ ...form, due: e.target.value })}
        />
      </label>
      <label className="publish-check">
        <input
          type="checkbox"
          checked={form.active}
          onChange={(e) => edit({ ...form, active: e.target.checked })}
        />{' '}
        Hiển thị trong Homework
      </label>
      {data.closed.includes(form.lesson) && (
        <small>Bài học đang đóng. Bài giao sẽ ẩn đến khi mở bài học.</small>
      )}
      {message && <p role="alert">{message}</p>}
      <div className="between-row">
        <button type="button" className="text" onClick={close}>
          Hủy
        </button>
        <button className="primary">
          <CircleCheck />
          Áp dụng
        </button>
      </div>
    </form>
  )
}
function Assignments({
  data,
  change,
  editing,
  edit,
}: {
  data: Classroom
  change: (c: Classroom) => void
  editing?: Assignment
  edit: (a?: Assignment) => void
}) {
  if (editing)
    return <Editor assignment={editing} data={data} close={() => edit()} change={change} />
  function add() {
    const first = lessons.find((l) => !data.closed.includes(l.id)) ?? lessons[0]
    edit({
      id: crypto.randomUUID(),
      title: '',
      lesson: first.id,
      tab: paths[first.id].findIndex((b) => b.range),
      due: '',
      active: true,
      instructions: '',
    })
  }
  return (
    <>
      <div className="manager-label">
        <div>
          <h3>Homework</h3>
          <small>{data.homework.length} bài đã tạo</small>
        </div>
        <button className="primary" onClick={add}>
          <Plus />
          Giao bài
        </button>
      </div>
      {data.homework.map((a) => (
        <div className="assigned-row" key={a.id}>
          <div>
            <b>{a.title}</b>
            <small>
              {lessons.find((l) => l.id === a.lesson)?.numberedTitle} ·{' '}
              {paths[a.lesson][a.tab].title}
            </small>
            <small>
              {formatDue(a.due)} {data.closed.includes(a.lesson) && '· Bài học đang đóng'}
            </small>
          </div>
          <div>
            <button
              className="text"
              onClick={() =>
                change({
                  ...data,
                  homework: data.homework.map((h) =>
                    h.id === a.id ? { ...h, active: !h.active } : h,
                  ),
                })
              }
            >
              {a.active ? 'Tạm ẩn' : 'Hiển thị'}
            </button>
            <button className="icon" aria-label={'Sửa ' + a.title} onClick={() => edit(a)}>
              <Pencil />
            </button>
            <button
              className="icon"
              aria-label={'Xóa ' + a.title}
              onClick={() => {
                if (confirm('Xóa bài giao “' + a.title + '” khỏi danh sách?'))
                  change({ ...data, homework: data.homework.filter((h) => a.id !== h.id) })
              }}
            >
              <Trash2 />
            </button>
          </div>
        </div>
      ))}
      {!data.homework.length && (
        <div className="empty">
          <ClipboardList />
          <h3>Chưa có bài giao</h3>
          <p>Chọn một nhóm câu hỏi và đặt hạn nộp cho lớp.</p>
        </div>
      )}
      <small>
        Học viên làm trong khóa học và có thể tải bài để gửi riêng. Không ghi thông tin cá nhân vào
        bài giao công khai.
      </small>
    </>
  )
}

function Dashboard({ session, exit }: { session: AdminSession | null; exit: () => void }) {
  const current = useSchool()
  const [revision, setRevision] = useState(session?.sha || '')
  const [baseline, setBaseline] = useState(session?.data ?? current)
  const [draft, change] = useState(baseline)
  const [busy, wait] = useState(false)
  const [mode, select] = useState(0)
  const [assignment, edit] = useState<Assignment>()
  const [meeting, arrange] = useState<Meeting>()
  const editing = meeting ?? assignment
  const [message, notify] = useState('')
  const [failure, fail] = useState('')
  const dirty = JSON.stringify(draft) !== JSON.stringify(baseline)
  useEffect(() => {
    if (!dirty && !editing) return
    function warn(e: BeforeUnloadEvent) {
      e.preventDefault()
      e.returnValue = true
    }
    function leave(e: MouseEvent) {
      if (
        e.defaultPrevented ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey ||
        e.altKey ||
        !(e.target instanceof Element)
      )
        return
      const link = e.target.closest('a')
      if (
        link?.hash &&
        link.hash !== location.hash &&
        !confirm('Rời trang quản trị và bỏ thay đổi chưa lưu?')
      )
        e.preventDefault()
    }
    window.addEventListener('beforeunload', warn)
    document.addEventListener('click', leave, true)
    return () => {
      window.removeEventListener('beforeunload', warn)
      document.removeEventListener('click', leave, true)
    }
  }, [dirty, editing])
  async function save() {
    if (!session || !dirty || busy || editing) return
    wait(true)
    fail('')
    notify('')
    try {
      setRevision(await session.publish(draft, revision))
      setBaseline(draft)
      notify('Đã lưu trên GitHub. Lớp học sẽ cập nhật sau khi GitHub Pages xuất bản.')
    } catch (e) {
      fail(errorText(e))
    } finally {
      wait(false)
    }
  }
  return (
    <>
      <div className="admin-intro">
        <div>
          <small>{session ? 'Đã kết nối GitHub' : 'Xem thử · Thay đổi chỉ ở màn hình này'}</small>
          <h1>Quản trị lớp học</h1>
        </div>
        <button
          className="secondary"
          disabled={busy}
          onClick={() => {
            if ((!dirty && !editing) || confirm('Rời trình chỉnh sửa và bỏ thay đổi chưa lưu?'))
              exit()
          }}
        >
          <LogOut />
          {session ? 'Đăng xuất' : 'Thoát xem thử'}
        </button>
      </div>
      <div className="admin-toolbar">
        <div className="group-picker">
          {['Bài học', 'Homework', 'Buổi học', 'Học viên'].map((label, i) => (
            <button
              key={i}
              disabled={!!editing}
              aria-pressed={i === mode}
              onClick={() => select(i)}
            >
              {i === 0 ? (
                <BookOpen />
              ) : i === 1 ? (
                <ClipboardList />
              ) : i === 2 ? (
                <CalendarDays />
              ) : (
                <Users />
              )}
              {label}
            </button>
          ))}
        </div>
        <div>
          {dirty && (
            <button
              className="text"
              disabled={busy || !!editing}
              onClick={() => {
                change(baseline)
                fail('')
              }}
            >
              Hoàn tác
            </button>
          )}
          {(mode !== 3 || dirty) && (
            <button
              className="primary"
              onClick={save}
              disabled={!session || busy || !dirty || !!editing}
            >
              <Save />
              {busy ? 'Đang lưu…' : 'Xuất bản'}
            </button>
          )}
        </div>
      </div>
      {failure && <p role="alert">{failure}</p>}
      {message && !dirty && (
        <p className="saved-message" role="status">
          {message}
        </p>
      )}
      {dirty && session && !editing && (
        <div role="status" className="dirty-message">
          Có thay đổi chưa xuất bản.
        </div>
      )}
      <fieldset className="panel admin-panel" disabled={busy}>
        {mode === 0 ? (
          <LessonManager data={draft} change={change} />
        ) : mode === 1 ? (
          <Assignments data={draft} change={change} editing={assignment} edit={edit} />
        ) : mode === 2 ? (
          <Planner data={draft} change={change} editing={meeting} edit={arrange} />
        ) : null}
        <div hidden={mode !== 3}>
          <StudentManager data={draft} preview={!session} />
        </div>
      </fieldset>
    </>
  )
}

export default function Admin({ section }: { section?: string }) {
  const school = useSchool()
  const [session, enter] = useState<AdminSession | null>()
  const [busy, wait] = useState(false)
  const [message, notify] = useState('')
  const secure =
    location.origin === 'https://thanh990522.github.io' ||
    ['localhost', '127.0.0.1'].includes(location.hostname)
  async function login(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!secure || busy) return
    const field = e.currentTarget.elements.namedItem('key') as HTMLInputElement
    const key = field.value.trim()
    field.value = ''
    wait(true)
    notify('')
    try {
      enter(await connect(key))
    } catch (err) {
      notify(errorText(err))
    } finally {
      wait(false)
    }
  }
  if (section === 'hoc-vien')
    return (
      <div className="admin-page">
        <div className="admin-intro">
          <div>
            <small>IELTS WITH HCT</small>
            <h1>Tiến độ lớp học</h1>
          </div>
          <a className="secondary" href="#admin">
            <ArrowLeft />
            Quản trị
          </a>
        </div>
        <div className="panel admin-panel standalone">
          <StudentManager data={school} />
        </div>
      </div>
    )
  return (
    <div className="admin-page">
      {session !== undefined ? (
        <Dashboard session={session} exit={() => enter(undefined)} />
      ) : (
        <div className="admin-gate">
          <div className="admin-visual">
            <ShieldCheck size={48} />
            <h1>Quản trị lớp học</h1>
            <p>IELTS with HCT</p>
            <a className="student-entry" href="#admin/hoc-vien">
              <Users />
              Theo dõi học viên
            </a>
            <div>
              <CalendarDays />
              Sắp xếp bài theo buổi
            </div>
            <div>
              <Unlock />
              Đóng mở từng bài học
            </div>
            <div>
              <ClipboardList />
              Giao bài và đặt hạn nộp
            </div>
          </div>
          <form onSubmit={login} autoComplete="off">
            <a className="secondary narrow-entry" href="#admin/hoc-vien">
              <Users />
              Theo dõi học viên
            </a>
            <h2>Đăng nhập bằng GitHub</h2>
            <p>Dành cho người có quyền ghi vào kho khóa học.</p>
            {secure && (
              <>
                <label>
                  Token GitHub
                  <input
                    type="password"
                    name="key"
                    required
                    autoComplete="off"
                    placeholder="Fine-grained access token"
                  />
                </label>
                <small>Chỉ dùng trong phiên này, gửi trực tiếp đến GitHub.</small>
                <details>
                  <summary>
                    <KeyRound />
                    Cách tạo token
                    <ChevronDown />
                  </summary>
                  <p>
                    Chọn riêng kho GitHub của <b>IELTS with HCT</b>, cấp quyền{' '}
                    <b>Contents · Read and write</b> và đặt thời hạn ngắn. Không chia sẻ token.
                  </p>
                  <a
                    className="text"
                    href="https://github.com/settings/personal-access-tokens/new"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Tạo trên GitHub ↗
                  </a>
                </details>
                {message && <p role="alert">{message}</p>}
                <button className="primary" disabled={busy}>
                  <ShieldCheck />
                  {busy ? 'Đang xác minh…' : 'Kết nối GitHub'}
                </button>
              </>
            )}
            <button type="button" disabled={busy} className="text" onClick={() => enter(null)}>
              <Eye />
              Xem thử giao diện
            </button>
          </form>
        </div>
      )}
    </div>
  )
}
