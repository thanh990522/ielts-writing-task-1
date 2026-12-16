import { useEffect, useState, type FormEvent } from 'react'
import {
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  FileSpreadsheet,
  Link2,
  LogOut,
  Pencil,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  Upload,
  UserPlus,
  Users,
  X,
} from 'lucide-react'
import code from '../apps-script/Code.gs?raw'
import { answerKey, twoDigits } from './course'
import { assigned, formatDue, type Classroom } from './classroom'
import { indices, paths } from './path'
import { members, planOf, stepMap, tally, homeworkTally } from './schedule'
import {
  teacher,
  importReport,
  inviteLink,
  deploymentId,
  type Student,
  type Change,
  type Roster,
} from './tracking'

type Connection = { deployment: string; call: Roster; students: Student[] }
const scriptUrlKey = 'hct-sheet-url'
const errorText = (e: unknown) => (e instanceof Error ? e.message : 'Vui lòng thử lại.')
const dateLabel = (s: string) =>
  s && Number.isFinite(Date.parse(s))
    ? new Date(s).toLocaleString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Asia/Ho_Chi_Minh',
      })
    : ''
function savedUrl() {
  try {
    return localStorage.getItem(scriptUrlKey) || ''
  } catch {
    return ''
  }
}
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

function Setup({ connect }: { connect: (c: Connection) => void }) {
  const [message, notify] = useState('')
  const [busy, wait] = useState(false)
  const [copied, mark] = useState('')
  const secure =
    location.origin === 'https://thanh990522.github.io' ||
    ['localhost', '127.0.0.1'].includes(location.hostname)
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (busy || !secure) return
    const form = e.currentTarget,
      data = new FormData(form)
    const url = String(data.get('url')).trim()
    const key = String(data.get('adminSecret')).trim()
    ;(form.elements.namedItem('adminSecret') as HTMLInputElement).value = ''
    wait(true)
    notify('')
    try {
      const deployment = deploymentId(url)
      const call = teacher(deployment, key)
      const students = await call({ action: 'list' })
      try {
        localStorage.setItem(scriptUrlKey, url)
      } catch {
        /* optional */
      }
      connect({ deployment, call, students })
    } catch (e) {
      notify(errorText(e))
    } finally {
      wait(false)
    }
  }
  return (
    <div className="sheet-setup">
      <form className="assignment-editor" onSubmit={submit} autoComplete="off">
        <h2>
          <FileSpreadsheet />
          Theo dõi học viên
        </h2>
        <small>Thêm email, gửi liên kết riêng và xem tiến độ từng buổi trong lớp của bạn.</small>
        {secure ? (
          <>
            <label>
              URL ứng dụng web Apps Script
              <input
                type="url"
                required
                name="url"
                defaultValue={savedUrl()}
                placeholder="https://script.google.com/macros/s/…/exec"
              />
            </label>
            <label>
              Khóa quản trị Google Sheets
              <input
                type="password"
                name="adminSecret"
                required
                placeholder="hct_…"
                autoComplete="off"
              />
            </label>
            <small>
              Chỉ dùng URL do chính bạn triển khai. Khóa chỉ được giữ trong phiên quản trị này.
            </small>
            {message && <p role="alert">{message}</p>}
            <button className="primary" disabled={busy}>
              <ShieldCheck />
              {busy ? 'Đang xác minh…' : 'Kết nối Google Sheets'}
            </button>
          </>
        ) : (
          <p role="alert">Hãy mở website chính thức để kết nối lớp.</p>
        )}
      </form>
      <div className="sheet-guide">
        <h3>Kết nối và cập nhật</h3>
        <p>
          Đã có lớp? Thay mã Code.gs, lưu rồi vào{' '}
          <b>Triển khai → Quản lý bản triển khai → Chỉnh sửa → Phiên bản mới</b> để đồng bộ câu mới
          và giữ liên kết hiện tại.
        </p>
        <ol>
          <li>
            Mở{' '}
            <a href="https://sheets.new/" target="_blank" rel="noreferrer">
              Google Sheets mới ↗
            </a>
            , giữ quyền chia sẻ <b>Bị hạn chế</b>. Chọn <b>Tiện ích mở rộng → Apps Script</b>.
          </li>
          <li>
            Thay mã trong Code.gs bằng mã dưới đây, lưu và tải lại bảng tính.
            <button
              className="secondary"
              type="button"
              onClick={async () => mark((await copyText(code)) ? 'copied' : 'manual')}
            >
              <Copy />
              {copied === 'copied' ? 'Đã sao chép' : 'Sao chép mã Apps Script'}
            </button>
            {copied === 'manual' && (
              <textarea
                readOnly
                aria-label="Mã Apps Script"
                onFocus={(e) => e.target.select()}
                value={code}
              />
            )}
          </li>
          <li>
            Trong bảng tính, chọn <b>IELTS with HCT → Khởi tạo và xem khóa</b>. Cấp quyền cho mã của
            bạn và sao chép khóa quản trị.
          </li>
          <li>
            Trong Apps Script, chọn <b>Triển khai → Tùy chọn triển khai mới → Ứng dụng web</b>. Thực
            thi dưới tên <b>Tôi</b>, quyền truy cập <b>Bất kỳ ai</b>. Dán URL /exec và khóa vào biểu
            mẫu.
          </li>
        </ol>
        <small>
          Ứng dụng web kiểm tra quyền ở mỗi yêu cầu. Bảng tính vẫn riêng tư. Không gửi khóa quản trị
          cho học viên.
        </small>
      </div>
    </div>
  )
}

function demoConnection(data: Classroom): Connection {
  const steps = planOf(data).flatMap((m) => m.lessons.flatMap((id) => stepMap[id]))
  const sample = (name: string, num: number, n: number): Student => ({
    id: 'demo-' + num,
    name,
    email: ['an', 'minh', 'chi', 'linh'][num] + '@example.com',
    invite: '',
    steps: steps.slice(0, n),
    joined: n ? new Date().toISOString() : '',
    updated: n ? new Date().toISOString() : '',
  })
  let list = [
    sample('Nguyễn An', 0, Math.round(steps.length * 0.64)),
    sample('Lê Minh', 1, 13),
    sample('Phạm Chi', 2, 0),
    sample('Trần Linh', 3, steps.length),
  ]
  return {
    deployment: '',
    students: list,
    call: async (cmd) => {
      if (cmd.action === 'remove') list = list.filter((s) => s.id !== cmd.id)
      if (cmd.action === 'add' || cmd.action === 'edit') {
        if (list.some((s) => s.email === cmd.email && s.id !== cmd.id))
          throw new Error('Email này đã có trong lớp.')
        const record = { name: cmd.name, email: cmd.email }
        if (cmd.action === 'edit')
          list = list.map((s) => (s.id === cmd.id ? { ...s, ...record } : s))
        else list = [...list, { ...sample('', 0, 0), ...record, id: crypto.randomUUID() }]
      }
      return list
    },
  }
}
export function StudentManager({ data, preview = false }: { data: Classroom; preview?: boolean }) {
  const [connection, set] = useState<Connection | undefined>(() =>
    preview ? demoConnection(data) : undefined,
  )
  if (!connection) return <Setup connect={set} />
  return <Dashboard data={data} connection={connection} disconnect={() => set(undefined)} />
}

function Meter({ n }: { n: number }) {
  return (
    <span className="track-meter">
      <progress aria-label="Tỷ lệ hoàn thành" max="100" value={n} />
      <b>{n}%</b>
    </span>
  )
}
function Dashboard({
  data,
  connection,
  disconnect,
}: {
  data: Classroom
  connection: Connection
  disconnect: () => void
}) {
  const { deployment, call } = connection
  const demo = !deployment
  const [students, store] = useState(connection.students)
  const [busy, wait] = useState(false)
  const [message, notify] = useState('')
  const [error, fail] = useState('')
  const [filter, filterBy] = useState('')
  const [state, choose] = useState('')
  const [query, search] = useState('')
  const [current, inspect] = useState('')
  const [form, edit] = useState<{ name: string; email: string; id?: string }>()
  const [manual, expose] = useState('')
  const plan = planOf(data)
  const selected = plan.find((m) => m.id === filter)
  const ids = selected?.lessons ?? plan.flatMap((m) => m.lessons)
  const rows = students.map((s) => {
    const steps = new Set(s.steps)
    return { s, steps, ...tally(ids, steps) }
  })
  const shown = rows.filter(({ s, percent }) => {
    const match =
      !state ||
      (state === 'done'
        ? percent === 100
        : state === 'new'
          ? percent === 0
          : percent > 0 && percent < 100)
    return match && (s.name + ' ' + s.email).toLowerCase().includes(query.trim().toLowerCase())
  })
  const student = students.find((s) => s.id === current)
  const done = new Set(student?.steps)
  const completed = rows.filter((r) => r.percent === 100).length
  const mean = rows[0]?.total
    ? Math.floor((100 * rows.reduce((sum, r) => sum + r.count, 0)) / (rows[0].total * rows.length))
    : 0
  function clear() {
    notify('')
    fail('')
    expose('')
  }
  async function run(cmd: Change, text: string) {
    if (busy) return
    wait(true)
    clear()
    try {
      const list = await call(cmd)
      store(list)
      notify(text)
      if (cmd.action === 'add' || cmd.action === 'edit') {
        inspect(list.find((s) => s.email === cmd.email)?.id ?? '')
        filterBy('')
        choose('')
        search('')
        edit(undefined)
      }
      if (cmd.action === 'remove') inspect('')
    } catch (err) {
      fail(errorText(err))
    } finally {
      wait(false)
    }
  }
  useEffect(() => {
    if (demo || busy || form) return
    let live = true
    const timer = setInterval(async () => {
      if (document.hidden) return
      try {
        const next = await call({ action: 'list' })
        if (live) store(next)
      } catch (err) {
        if (live) fail(errorText(err))
      }
    }, 60000)
    return () => {
      live = false
      clearInterval(timer)
    }
  }, [demo, call, busy, form])
  async function upload(file?: File) {
    if (!file || busy || demo) return
    wait(true)
    clear()
    try {
      if (file.size > 16000) throw new Error('Tệp báo cáo quá lớn.')
      const email = await importReport(deployment, students, await file.text())
      store(await call({ action: 'list' }))
      notify('Đã nhập tiến độ của ' + email + '.')
    } catch (err) {
      fail(errorText(err))
    } finally {
      wait(false)
    }
  }
  return (
    <div className="roster">
      <div className="manager-label">
        <div>
          <h2>Học viên</h2>
          <small>
            {demo
              ? 'Dữ liệu minh họa · Không nhập email thật'
              : 'Google Sheets riêng · Tự làm mới mỗi phút'}
          </small>
        </div>
        <div>
          {!demo && (
            <button
              className="icon"
              disabled={busy}
              title="Ngắt Google Sheets"
              aria-label="Ngắt Google Sheets"
              onClick={disconnect}
            >
              <LogOut />
            </button>
          )}
          <button
            className="icon"
            disabled={busy}
            title="Làm mới"
            aria-label="Làm mới"
            onClick={() => run({ action: 'list' }, 'Đã cập nhật tiến độ.')}
          >
            <RefreshCw />
          </button>
          <button
            className="primary"
            disabled={busy || !!form}
            onClick={() => {
              clear()
              edit({ name: '', email: '' })
            }}
          >
            <UserPlus />
            Thêm học viên
          </button>
        </div>
      </div>
      {error && <p role="alert">{error}</p>}
      {message && (
        <p className="saved-message" role="status">
          {message}
        </p>
      )}
      {form ? (
        <form
          className="assignment-editor roster-form"
          onSubmit={(e) => {
            e.preventDefault()
            const email = form.email.trim().toLowerCase()
            if (
              form.id &&
              student?.email !== email &&
              !confirm('Đổi email sẽ vô hiệu hóa liên kết cũ. Giữ tiến độ và cấp liên kết mới?')
            )
              return
            void run(
              { ...form, action: form.id ? 'edit' : 'add', name: form.name.trim(), email },
              form.id
                ? 'Đã cập nhật thông tin.'
                : 'Đã thêm học viên. Hãy sao chép và gửi riêng liên kết mời.',
            )
          }}
        >
          <h3>{form.id ? 'Chỉnh sửa học viên' : 'Học viên mới'}</h3>
          <label>
            Email học viên
            <input
              type="email"
              required
              autoFocus
              maxLength={254}
              placeholder="hocvien@example.com"
              value={form.email}
              onChange={(e) => edit({ ...form, email: e.target.value })}
            />
          </label>
          <label>
            Họ và tên (tùy chọn)
            <input
              maxLength={80}
              value={form.name}
              onChange={(e) => edit({ ...form, name: e.target.value })}
            />
          </label>
          <small>Thông tin lưu trực tiếp vào bảng tính riêng. Website không tự gửi thư mời.</small>
          <div className="between-row">
            <button
              className="text"
              type="button"
              disabled={busy}
              onClick={() => {
                edit(undefined)
                clear()
              }}
            >
              Hủy
            </button>
            <button className="primary" disabled={busy}>
              <Check />
              {busy ? 'Đang lưu…' : 'Lưu học viên'}
            </button>
          </div>
        </form>
      ) : (
        <>
          <div className="track-filters">
            <label>
              <CalendarDays />
              <select
                aria-label="Lọc theo buổi"
                value={selected?.id ?? ''}
                onChange={(e) => {
                  filterBy(e.target.value)
                  clear()
                }}
              >
                <option value="">Tất cả buổi học</option>
                {plan.map((m, i) => (
                  <option key={m.id} value={m.id}>
                    Buổi {twoDigits(i + 1)} · {m.title}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <Search />
              <input
                type="search"
                aria-label="Tìm học viên"
                placeholder="Tên hoặc email"
                value={query}
                onChange={(e) => {
                  search(e.target.value)
                  inspect('')
                  clear()
                }}
              />
            </label>
            <select
              aria-label="Trạng thái học"
              value={state}
              onChange={(e) => {
                choose(e.target.value)
                inspect('')
                clear()
              }}
            >
              <option value="">Mọi trạng thái</option>
              <option value="new">Chưa học</option>
              <option value="partial">Đang học</option>
              <option value="done">Đã xong</option>
            </select>
          </div>
          <div className="track-summary">
            <div>
              <Users />
              <span>
                <small>Sĩ số</small>
                <b>{students.length}</b>
              </span>
            </div>
            <div>
              <Check />
              <span>
                <small>Hoàn thành</small>
                <b>
                  {completed}/{students.length}
                </b>
              </span>
            </div>
            <div>
              <CalendarDays />
              <span>
                <small>Trung bình lớp</small>
                <b>{mean}%</b>
              </span>
            </div>
          </div>
          {student && (
            <section className="track-detail">
              <div className="between-row">
                <div>
                  <h3>{student.name || student.email}</h3>
                  {student.name && <small>{student.email}</small>}
                </div>
                <button
                  className="icon"
                  aria-label="Đóng chi tiết"
                  onClick={() => {
                    inspect('')
                    clear()
                  }}
                >
                  <X />
                </button>
              </div>
              <div className="person-actions">
                {!demo && (
                  <button
                    className="secondary"
                    disabled={busy}
                    onClick={async () => {
                      clear()
                      const link = inviteLink(deployment, student)
                      if (await copyText(link))
                        notify(
                          'Đã sao chép. Gửi riêng cho học viên, kèm lời nhắc nhập đúng email đã đăng ký.',
                        )
                      else expose(link)
                    }}
                  >
                    <Link2 />
                    Sao chép liên kết mời
                  </button>
                )}
                <button
                  className="text"
                  disabled={busy}
                  onClick={() => {
                    clear()
                    edit({ id: student.id, name: student.name, email: student.email })
                  }}
                >
                  <Pencil />
                  Sửa
                </button>
                {!demo && (
                  <button
                    className="text"
                    disabled={busy}
                    onClick={() => {
                      if (confirm('Vô hiệu hóa liên kết và các kết nối hiện tại của học viên này?'))
                        run(
                          { action: 'rotate', id: student.id },
                          'Đã đổi liên kết. Hãy gửi liên kết mới cho học viên.',
                        )
                    }}
                  >
                    <RefreshCw />
                    Đổi liên kết
                  </button>
                )}
                <button
                  className="text danger"
                  disabled={busy}
                  onClick={() => {
                    if (
                      confirm(
                        'Xóa ' +
                          student.email +
                          ' và tiến độ khỏi Google Sheets? Không thể hoàn tác trong trang quản trị.',
                      )
                    )
                      run({ action: 'remove', id: student.id }, 'Đã xóa học viên.')
                  }}
                >
                  <Trash2 />
                  Xóa
                </button>
              </div>
              {manual && (
                <input
                  readOnly
                  value={manual}
                  aria-label="Liên kết mời riêng"
                  onFocus={(e) => e.target.select()}
                />
              )}
              <div className="session-insights">
                {plan.map((m, i) => {
                  if (selected && m !== selected) return null
                  const t = tally(m.lessons, done)
                  return (
                    <details key={m.id + (selected ? 'active' : 'all')} open={!!selected}>
                      <summary>
                        <ChevronDown />
                        <span>
                          <b>
                            Buổi {twoDigits(i + 1)} · {m.title}
                          </b>
                          <small>
                            {m.date && formatDue(m.date) + ' · '}
                            {t.read}/{t.theory} lý thuyết · {t.submitted}/{t.questions} câu
                          </small>
                        </span>
                        <Meter n={t.percent} />
                      </summary>
                      {members(m).map((l) => {
                        const item = tally([l.id], done)
                        const homework = homeworkTally(l, done)
                        return (
                          <div key={l.id}>
                            <span>
                              {l.numberedTitle} {data.closed.includes(l.id) && '· Đã đóng'}
                            </span>
                            <small>
                              {item.read}/{item.theory} mục · {item.submitted}/{item.questions} câu
                              · Homework {homework.submitted}/{homework.total}
                            </small>
                          </div>
                        )
                      })}
                      {assigned(data)
                        .filter((h) => m.lessons.includes(h.lesson))
                        .map((h) => {
                          const items = indices(paths[h.lesson][h.tab].range!)
                          return (
                            <div key={h.id}>
                              <b>Homework · {h.title}</b>
                              <small>
                                {items.filter((q) => done.has('q' + answerKey(h.lesson, q))).length}
                                /{items.length} câu
                              </small>
                            </div>
                          )
                        })}
                    </details>
                  )
                })}
              </div>
            </section>
          )}
          <div className="roster-list">
            <div className="track-columns">
              <span>Học viên ({shown.length})</span>
              <span>Lý thuyết</span>
              <span>Câu đã nộp</span>
              <span>Tiến độ</span>
              <span>Cập nhật</span>
            </div>
            {shown.map(({ s, read, theory, submitted, questions, percent }) => (
              <button
                key={s.id}
                className="track-columns"
                aria-pressed={s.id === current}
                onClick={() => {
                  clear()
                  inspect(s.id === current ? '' : s.id)
                  requestAnimationFrame(() =>
                    document.querySelector('.track-detail')?.scrollIntoView({ block: 'nearest' }),
                  )
                }}
              >
                <span>
                  <b>{s.name || s.email}</b>
                  {s.name && <small>{s.email}</small>}
                </span>
                <span>
                  {read}/{theory}
                  <small> lý thuyết</small>
                </span>
                <span>
                  {submitted}/{questions}
                  <small> câu</small>
                </span>
                <Meter n={percent} />
                <small>{dateLabel(s.updated) || (s.joined ? 'Đã kết nối' : 'Chưa vào lớp')}</small>
                <ChevronRight />
              </button>
            ))}
            {!shown.length && (
              <div className="hw-empty">
                {students.length
                  ? 'Không có học viên phù hợp.'
                  : 'Chọn Thêm học viên để bắt đầu theo dõi lớp.'}
              </div>
            )}
          </div>
          <div className="track-foot">
            <small>
              Chọn một học viên để xem từng bài. Mỗi mục đã học và mỗi câu từng nộp được tính một
              lần trong lịch. Giờ Việt Nam.
            </small>
            {!demo && (
              <label className="secondary">
                <Upload />
                Nhập báo cáo
                <input
                  hidden
                  type="file"
                  accept=".json"
                  disabled={busy}
                  onChange={(e) => {
                    void upload(e.target.files?.[0])
                    e.target.value = ''
                  }}
                />
              </label>
            )}
          </div>
        </>
      )}
    </div>
  )
}
