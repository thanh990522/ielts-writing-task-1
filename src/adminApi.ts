import { validate, type Classroom } from './classroom.ts'

// Resolve the current repository name by its stable ID. Never follow redirects with a token.
const repositoryId = 1496072567
const repo = 'https://api.github.com/repositories/' + repositoryId
const branch = 'gh-pages'

async function request(url: string, token: string, body?: string) {
  const response = await fetch(url, {
    method: body ? 'PUT' : 'GET',
    body,
    credentials: 'omit',
    cache: 'no-store',
    redirect: 'error',
    referrerPolicy: 'no-referrer',
    headers: {
      Authorization: 'Bearer ' + token,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
  })
  if ([409, 422].includes(response.status))
    throw new Error('Cấu hình đã thay đổi. Hãy tải lại và kiểm tra trước khi lưu.')
  if (!response.ok)
    throw new Error(
      response.status === 401
        ? 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn.'
        : response.status === 403
          ? 'Hãy kiểm tra quyền ghi Contents của GitHub.'
          : 'Không truy cập được cấu hình trên GitHub.',
    )
  return response.json()
}

function encode(data: Classroom) {
  const bytes = new TextEncoder().encode(JSON.stringify(data, null, 2) + '\n')
  if (bytes.length > 900000) throw new Error('Cần giảm dung lượng danh sách bài tập.')
  let s = ''
  for (const byte of bytes) s += String.fromCharCode(byte)
  return btoa(s)
}
export async function connect(token: string) {
  const project = await request(repo, token)
  if (!project.permissions?.push) throw new Error('Tài khoản cần có quyền ghi vào kho khóa học.')
  if (project.id !== repositoryId || !/^thanh990522\/[a-zA-Z0-9_.-]+$/.test(project.full_name))
    throw new Error('Không xác minh được kho GitHub của khóa học.')
  const file = 'https://api.github.com/repos/' + project.full_name + '/contents/classroom.json'
  const current = await request(file + '?ref=' + branch, token)
  const text = new TextDecoder().decode(Uint8Array.from(atob(current.content), (c) => c.charCodeAt(0)))
  const data = validate(JSON.parse(text))
  const sha = current.sha
  if (!sha) throw new Error('Thiếu phiên bản cấu hình.')
  // Keep the credential in this session closure. Only the public class settings leave the browser.
  async function publish(settings: Classroom, revision: string) {
    const content = encode(validate(settings))
    const result = await request(
      file,
      token,
      JSON.stringify({
        message: 'Update lesson availability and homework',
        content,
        branch,
        sha: revision,
      }),
    )
    if (!result.content?.sha) throw new Error('Không xác minh được lần lưu này.')
    return result.content.sha as string
  }
  return { data, sha: sha as string, publish }
}
export type AdminSession = Awaited<ReturnType<typeof connect>>
