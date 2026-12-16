import { useEffect, useRef, useState, type FormEvent } from 'react'
import { CircleCheck, CloudOff, Download, Link2, LogOut, RefreshCw, ShieldCheck } from 'lucide-react'
import { copyGuest, progressKey, type Learning } from './progress'
import { createReport, credentials, isAccount, parseInvite, sync, type Account } from './tracking'
import { milestones } from './schedule'

const sessionKey = 'hct-class-account'
type Access = { account: Account; steps?: string[] }
export const profileId = ({ deployment, id }: Pick<Account, 'deployment' | 'id'>) =>
  deployment + '-' + id
export function loadAccess(): Access | undefined {
  if (document.querySelector('meta[name="hct-offline"]')) return
  try {
    const a = JSON.parse(
      sessionStorage.getItem(sessionKey) || localStorage.getItem(sessionKey) || 'null',
    )
    if (isAccount(a)) return { account: a }
  } catch {
    /* Study without storage is still possible. */
  }
}

export function useEnrollment(
  access: Access | undefined,
  enter: (access?: Access) => void,
  progress: Learning,
  path: string,
) {
  const [invite, setInvite] = useState('')
  const [remote, setRemote] = useState(access?.steps ?? [])
  const [failure, notify] = useState('')
  const [busy, wait] = useState(false)
  const [retry, refresh] = useState(0)
  const [connected, confirmSync] = useState(!!access?.steps)
  const local = milestones(progress)
  const sent = useRef(new Set(access?.steps))
  const pending = local.filter((s) => !sent.current.has(s)).join(' ')
  const account = access?.account
  useEffect(() => {
    if (!path.startsWith('#buoi-hoc/moi/')) return
    setInvite(path)
    if (location.hash === path) {
      history.replaceState(null, '', location.pathname + location.search + '#buoi-hoc')
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    }
  }, [path])
  useEffect(() => {
    if (!account) return
    let live = true
    let timer: number
    async function send() {
      if (!live || !account) return
      wait(true)
      try {
        const steps = await sync(account, pending ? pending.split(' ') : [])
        if (!live) return
        sent.current = new Set(steps)
        setRemote(steps)
        notify('')
        confirmSync(true)
        if (retry) refresh(0)
      } catch (e) {
        if (!live) return
        notify((e as Error).message)
        timer = window.setTimeout(send, 60000)
      } finally {
        if (live) wait(false)
      }
    }
    if (pending || !connected || retry) {
      timer = window.setTimeout(send, pending ? 700 : 0)
    } else wait(false)
    const resume = () => refresh((n) => n + 1)
    window.addEventListener('online', resume)
    return () => {
      live = false
      clearTimeout(timer)
      window.removeEventListener('online', resume)
    }
  }, [account, pending, retry, connected])
  function change(next?: Access, remember = false) {
    try {
      sessionStorage.removeItem(sessionKey)
      localStorage.removeItem(sessionKey)
      if (next)
        (remember ? localStorage : sessionStorage).setItem(sessionKey, JSON.stringify(next.account))
    } catch {
      if (next) throw new Error('Hãy cho phép lưu dữ liệu trang để kết nối lớp.')
    }
    enter(next)
  }
  return {
    account,
    invite,
    setInvite,
    change,
    failure,
    busy,
    connected,
    pending,
    refresh: () => refresh((n) => n + 1),
    steps: new Set([...remote, ...local]),
  }
}
export type Enrollment = ReturnType<typeof useEnrollment>

export function ClassAccess({ enrollment: e }: { enrollment: Enrollment }) {
  const [open, toggle] = useState(false)
  const [busy, wait] = useState(false)
  const [error, fail] = useState('')
  const [url, input] = useState('')
  const currentInvite = e.invite || url
  const invitation = parseInvite(currentInvite.slice(currentInvite.indexOf('#')))
  let canCopy = false
  try {
    canCopy =
      !!invitation &&
      !!localStorage.getItem(progressKey()) &&
      !localStorage.getItem(progressKey(profileId(invitation)))
  } catch {}
  async function join(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!invitation) {
      fail('Hãy dán đúng liên kết mời riêng của giáo viên.')
      return
    }
    const data = new FormData(event.currentTarget)
    wait(true)
    fail('')
    try {
      const account = await credentials(invitation, String(data.get('email')))
      const steps = await sync(account, [])
      if (data.has('copy')) copyGuest(profileId(account))
      e.change({ account, steps }, data.has('remember'))
      e.setInvite('')
      input('')
      toggle(false)
    } catch (err) {
      fail((err as Error).message)
    } finally {
      wait(false)
    }
  }
  async function save() {
    if (!e.account) return
    const body = await createReport(e.account, [...e.steps])
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([body], { type: 'application/json' }))
    a.download = 'HCT-tien-do-' + new Date().toISOString().slice(0, 10) + '.json'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 3000)
  }
  if (open || e.invite)
    return (
      <form className="panel join-form" onSubmit={join}>
        <h3>
          <ShieldCheck /> Kết nối với giáo viên
        </h3>
        {!e.invite && (
          <label>
            Liên kết mời riêng
            <input
              type="password"
              autoComplete="off"
              required
              value={url}
              onChange={(ev) => input(ev.target.value.trim())}
              placeholder="Dán liên kết giáo viên đã gửi"
            />
          </label>
        )}
        {e.invite && !invitation && (
          <p role="alert">Liên kết không đầy đủ. Hãy xin lại liên kết từ giáo viên.</p>
        )}
        <label>
          Email đã đăng ký
          <input type="email" name="email" required maxLength={254} placeholder="ban@example.com" />
        </label>
        <small>
          Chỉ kết nối với liên kết do giáo viên gửi. Lớp sẽ nhận các mục đã học và câu đã nộp qua Google
          Sheets. Bài viết và ghi chú chỉ lưu trên thiết bị này.
        </small>
        {e.account && <small>Kết nối mới sẽ thay thế hồ sơ đang dùng trên máy này.</small>}
        {canCopy && (
          <label>
            <input type="checkbox" name="copy" /> Dùng cả bài làm và tiến độ tự học trên máy này
          </label>
        )}
        <label>
          <input type="checkbox" name="remember" /> Ghi nhớ trên thiết bị cá nhân
        </label>
        {error && <p role="alert">{error}</p>}
        <div className="between-row">
          <button
            type="button"
            className="text"
            disabled={busy}
            onClick={() => {
              toggle(false)
              input('')
              e.setInvite('')
              fail('')
            }}
          >
            Hủy
          </button>
          <button className="primary" disabled={busy || (!!e.invite && !invitation)}>
            <Link2 />
            {busy ? 'Đang kết nối…' : 'Tham gia lớp'}
          </button>
        </div>
      </form>
    )
  return (
    <div className="panel access-card">
      {e.account ? (
        <>
          <div>
            {e.failure ? <CloudOff /> : <CircleCheck />}
            <b>
              {e.busy
                ? 'Đang đồng bộ…'
                : e.failure
                  ? 'Chưa đồng bộ'
                  : !e.connected || e.pending
                    ? 'Đang chờ đồng bộ'
                    : 'Đã đồng bộ với lớp'}
            </b>
          </div>
          <div>
            <button className="text" disabled={e.busy} onClick={e.refresh}>
              <RefreshCw />
              Đồng bộ
            </button>
            <button className="text" onClick={save}>
              <Download />
              Tải báo cáo
            </button>
            <button
              className="text"
              onClick={() => {
                if (confirm('Ngắt kết nối trên máy này? Bạn sẽ cần liên kết mời để vào lại lớp.'))
                  e.change()
              }}
            >
              <LogOut />
              Ngắt kết nối
            </button>
          </div>
          {e.failure && (
            <p role="alert">
              {e.failure} Máy sẽ thử lại. Bạn cũng có thể tải báo cáo để gửi riêng cho giáo viên.
            </p>
          )}
        </>
      ) : (
        <>
          <div>
            <Link2 />
            <b>Bạn đang tự học</b>
            <small>Kết nối để giáo viên theo dõi tiến độ.</small>
          </div>
          <button className="secondary" onClick={() => toggle(true)}>
            Nhập liên kết mời
          </button>
        </>
      )}
    </div>
  )
}
