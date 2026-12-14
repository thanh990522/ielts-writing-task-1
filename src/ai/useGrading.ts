import { createContext, useContext, useRef, useState } from 'react'
import type { Store } from '../progress'
import type { CourseLesson } from '../course'
import { assess, type LocalEngine } from './assess'
import { submission } from './source'

type Job = { label: string; failed?: boolean; started: number }

export function useGrading({ saveAI }: Store) {
  const engine = useRef<LocalEngine | null>(null)
  const setup = useRef<AbortController | null>(null)
  const requests = useRef(new Map<string, AbortController>())
  const queue = useRef(Promise.resolve())
  const [model, setModel] = useState('')
  const [loading, setLoading] = useState('')
  const [error, setError] = useState('')
  const [jobs, setJobs] = useState<Record<string, Job>>({})
  function cancel(id: string) {
    requests.current.get(id)?.abort()
    requests.current.delete(id)
    setJobs((prev) => {
      if (!prev[id]) return prev
      const next = { ...prev }
      delete next[id]
      return next
    })
  }
  function disable() {
    setup.current?.abort()
    setup.current = null
    requests.current.forEach((r) => r.abort())
    requests.current.clear()
    setJobs({})
    // Let the active generation acknowledge its AbortSignal before disposing the worker.
    const active = engine.current
    if (active) void queue.current.finally(() => active.close())
    engine.current = null
    queue.current = Promise.resolve()
    setModel('')
    setLoading('')
    setError('')
  }
  async function enable(file?: File) {
    disable()
    const controller = new AbortController()
    setup.current = controller
    const { signal } = controller
    setLoading('Đang chuẩn bị AI…')
    try {
      const { loadEngine } = await import('./engine')
      if (signal.aborted) return
      const instance = await loadEngine(file, signal, (label) => {
        if (!signal.aborted) setLoading(label)
      })
      if (signal.aborted) return instance.close()
      engine.current = instance
      setModel(instance.name)
    } catch (e) {
      if (!signal.aborted)
        setError(
          e instanceof Error && /^(Tệp |Không thể )/.test(e.message)
            ? e.message
            : 'Không mở được bộ chấm. Kiểm tra kết nối khi dùng bản web hoặc mở bản HTML ngoại tuyến bằng Chrome mới.',
        )
    } finally {
      if (!signal.aborted) setLoading('')
    }
  }
  function grade(lesson: CourseLesson, index: number, answer: string, excerpt = false) {
    const runner = engine.current
    if (!runner || lesson.tasks[index].short) return
    const id = lesson.id + '-' + index
    cancel(id)
    const controller = new AbortController()
    requests.current.set(id, controller)
    const { signal } = controller
    const started = Date.now()
    const step = (label: string, failed = false) => {
      if (!signal.aborted) setJobs((prev) => ({ ...prev, [id]: { label, failed, started } }))
    }
    step('Đang chờ chấm…')
    // The WASM model accepts a single request at a time, including retries.
    queue.current = queue.current.then(async () => {
      if (signal.aborted) return
      try {
        const result = await assess(runner, submission(lesson, index, answer, excerpt), signal, step)
        if (!signal.aborted) {
          saveAI(id, answer, result)
          cancel(id)
        }
      } catch (e) {
        if (!signal.aborted) {
          requests.current.delete(id)
          step(
            e instanceof Error && e.message.startsWith('AI chưa')
              ? e.message
              : 'Chưa chấm được bài. Hãy kiểm tra độ dài bài hoặc thử mô hình khác trong Chấm AI.',
            true,
          )
        }
      }
    })
  }
  return { model, loading, error, jobs, enable, disable, grade, cancel }
}

export const GradingContext = createContext<ReturnType<typeof useGrading> | null>(null)
export function useAssessor() {
  const value = useContext(GradingContext)
  if (!value) throw Error('Missing grading context')
  return value
}
