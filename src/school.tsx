import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { type Classroom, validate } from './classroom'

const context = createContext<Classroom | null>(null)
export function useSchool() {
  const c = useContext(context)
  if (!c) throw new Error('Chưa tải lớp học.')
  return c
}

export function School({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Classroom>()
  const [failed, error] = useState(false)
  const [retry, refresh] = useState(0)
  useEffect(() => {
    if (document.querySelector('meta[name="hct-offline"]')) {
      setSettings({ version: 1, closed: [], homework: [] })
      return
    }
    let live = true
    let pending = false
    const controller = new AbortController()
    async function load() {
      if (document.hidden || pending) return
      pending = true
      try {
        const url = new URL('./classroom.json', document.baseURI)
        // Give each poll a different URL when GitHub Pages still serves a cached copy.
        url.searchParams.set('v', String(Math.floor(Date.now() / 60000)))
        const res = await fetch(url, { cache: 'no-store', signal: controller.signal })
        if (!res.ok) throw new Error()
        const data = validate(await res.json())
        if (live) {
          setSettings(data)
          error(false)
        }
      } catch {
        if (live) error(true)
      } finally {
        pending = false
      }
    }
    void load()
    const timer = setInterval(load, 60000)
    document.addEventListener('visibilitychange', load)
    return () => {
      live = false
      controller.abort()
      clearInterval(timer)
      document.removeEventListener('visibilitychange', load)
    }
  }, [retry])
  if (!settings)
    return (
      <div className="loading-school">
        <img alt="" src="./logo.svg" />
        <strong>IELTS with HCT</strong>
        {failed ? (
          <>
            <p>Chưa tải được lớp học.</p>
            <button
              className="primary"
              onClick={() => {
                error(false)
                refresh(retry + 1)
              }}
            >
              Thử lại
            </button>
          </>
        ) : (
          <p>Đang mở lớp học…</p>
        )}
      </div>
    )
  return (
    <context.Provider value={settings}>
      {failed && (
        <div className="network-hint" role="status">
          Mất kết nối · Đang dùng cấu hình lớp gần nhất
        </div>
      )}
      {children}
    </context.Provider>
  )
}
