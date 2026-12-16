import { allSteps } from './schedule.ts'

export type Student = {
  id: string
  name: string
  email: string
  invite: string
  joined: string
  updated: string
  steps: string[]
}
export type Account = { deployment: string; id: string; proof: string }
export type Invitation = Omit<Account, 'proof'> & { invite: string }
export type Change =
  | { action: 'list' }
  | { action: 'add' | 'edit'; name: string; email: string; id?: string }
  | { action: 'rotate' | 'remove'; id: string }
export type Roster = (command: Change) => Promise<Student[]>

const scriptPattern = /^[A-Za-z0-9_-]{30,200}$/
const idPattern = /^[0-9a-f-]{36}$/
const secretPattern = /^[0-9a-f]{64}$/
const base = 'https://script.google.com/macros/s/'
export function deploymentId(url: string) {
  const value = url.trim()
  const id = value.slice(base.length, -5)
  if (!scriptPattern.test(id) || value !== base + id + '/exec')
    throw new Error('Dán URL ứng dụng web Google Apps Script kết thúc bằng /exec.')
  return id
}
export function inviteLink(deployment: string, student: Student) {
  return (
    location.origin +
    location.pathname +
    '#buoi-hoc/moi/' +
    [deployment, student.id, student.invite].join('/')
  )
}
export function parseInvite(hash: string): Invitation | null {
  const [route, kind, deployment, id, invite, ...rest] = hash.split('/')
  return route === '#buoi-hoc' &&
    kind === 'moi' &&
    scriptPattern.test(deployment) &&
    idPattern.test(id) &&
    secretPattern.test(invite) &&
    !rest.length
    ? { deployment, id, invite }
    : null
}
const hex = (bytes: ArrayBuffer) =>
  Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, '0')).join('')
const bytes = (s: string) => new TextEncoder().encode(s)
export async function credentials(inv: Invitation, email: string): Promise<Account> {
  const hash = await crypto.subtle.digest(
    'SHA-256',
    bytes(inv.invite + '|' + email.trim().toLowerCase()),
  )
  return { deployment: inv.deployment, id: inv.id, proof: hex(hash) }
}
export function isAccount(a: Account) {
  return !!a && scriptPattern.test(a.deployment) && idPattern.test(a.id) && secretPattern.test(a.proof)
}
const errors: Record<string, string> = {
  invalid: 'Kiểm tra lại họ tên và email.',
  duplicate: 'Email này đã có trong lớp.',
  missing: 'Học viên không còn trong lớp. Hãy tải lại.',
  busy: 'Bảng tính đang bận. Vui lòng thử lại.',
  steps: 'Mã bài học đã thay đổi. Hãy cập nhật Apps Script.',
  sheet: 'Không đọc được HCT_Students. Hãy kiểm tra quyền và tiêu đề các cột.',
  setup: 'Mở bảng tính và chọn IELTS with HCT → Khởi tạo và xem khóa.',
}
async function post(deployment: string, payload: Record<string, unknown>) {
  if (!scriptPattern.test(deployment)) throw new Error('Địa chỉ lớp không hợp lệ.')
  let value
  try {
    // A simple POST supports Apps Script ContentService's cross-origin redirect.
    const res = await fetch(base + deployment + '/exec', {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      cache: 'no-store',
      signal: AbortSignal.timeout(30000),
    })
    if (!res.ok) throw new Error()
    value = await res.json()
  } catch {
    throw new Error(
      'Chưa kết nối được Google Sheets. Kiểm tra mạng, URL /exec và quyền truy cập ứng dụng web.',
    )
  }
  if (value?.error === 'denied')
    throw new Error(
      payload.action === 'sync'
        ? 'Email hoặc liên kết mời không còn hợp lệ. Hãy liên hệ giáo viên.'
        : 'Khóa quản trị không đúng hoặc đã được đổi.',
    )
  if (value?.error) throw new Error(errors[value.error] || 'Google Sheets không thể xử lý yêu cầu này.')
  return value
}
function validSteps(list: unknown): list is string[] {
  return Array.isArray(list) && list.length <= allSteps.size && list.every((s) => allSteps.has(s))
}
export function teacher(deployment: string, key: string): Roster {
  if (!/^hct_[a-f0-9]{64}$/.test(key))
    throw new Error('Nhập khóa quản trị từ menu IELTS with HCT của bảng tính.')
  return async (command) => {
    const data = await post(deployment, { ...command, key })
    if (
      !Array.isArray(data?.students) ||
      data.students.some(
        (s: Student) =>
          !s ||
          !idPattern.test(s.id) ||
          !secretPattern.test(s.invite) ||
          !validSteps(s.steps) ||
          ![s.name, s.email, s.joined, s.updated].every((f) => typeof f === 'string'),
      )
    )
      throw new Error('Dữ liệu lớp không hợp lệ. Kiểm tra mã Apps Script và bảng tính.')
    return data.students as Student[]
  }
}
export async function sync(a: Account, steps: string[]) {
  if (!isAccount(a) || !validSteps(steps))
    throw new Error('Không thể gửi dữ liệu. Kiểm tra liên kết của lớp.')
  const data = await post(a.deployment, { action: 'sync', id: a.id, proof: a.proof, steps })
  if (!validSteps(data?.steps) || !steps.every((s) => data.steps.includes(s)))
    throw new Error('Chưa xác nhận lưu tiến độ.')
  return data.steps as string[]
}

// A learner can send a signed, anonymous snapshot privately if their connection fails.
async function signature(a: Account, steps: string[]) {
  const key = await crypto.subtle.importKey(
    'raw',
    bytes(a.proof),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  return hex(await crypto.subtle.sign('HMAC', key, bytes(JSON.stringify([a.id, steps]))))
}
export async function createReport(a: Account, steps: string[]) {
  return JSON.stringify({ id: a.id, steps, signature: await signature(a, steps) })
}
export async function importReport(deployment: string, students: Student[], text: string) {
  let report
  try {
    report = JSON.parse(text)
  } catch {
    throw new Error('Tệp báo cáo không đọc được.')
  }
  const s = students.find((s) => s.id === report?.id)
  if (!s || !validSteps(report?.steps))
    throw new Error('Báo cáo không hợp lệ hoặc học viên chưa có trong lớp.')
  const a = await credentials({ ...s, deployment }, s.email)
  if (report.signature !== (await signature(a, report.steps)))
    throw new Error('Tệp đã bị sửa hoặc liên kết mời đã đổi.')
  await sync(a, report.steps)
  return s.email
}
