import { useCallback, useEffect, useState } from 'react'
import { Maximize2, Minimize2 } from 'lucide-react'

export function usePresentation(available: boolean) {
  const [on, set] = useState(false)
  const stop = useCallback(() => {
    set(false)
    if (document.fullscreenElement === document.documentElement)
      void document.exitFullscreen().catch(() => {})
  }, [])
  const start = () => {
    set(true)
    window.scrollTo(0, 0)
    // A projector-friendly layout remains available in embedded or unsupported browsers.
    if (!document.fullscreenElement && document.fullscreenEnabled)
      void document.documentElement.requestFullscreen().catch(() => {})
  }
  useEffect(() => {
    if (!on) return
    if (!available) {
      stop()
      return
    }
    function sync() {
      if (!document.fullscreenElement) set(false)
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape' && !document.querySelector('dialog[open]')) stop()
    }
    document.addEventListener('fullscreenchange', sync)
    window.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('fullscreenchange', sync)
      window.removeEventListener('keydown', escape)
    }
  }, [on, available, stop])
  return { presenting: on && available, toggle: on ? stop : start }
}
export type Presentation = ReturnType<typeof usePresentation>

export function PresentButton({ mode }: { mode: Presentation }) {
  const title = mode.presenting ? 'Thoát trình chiếu' : 'Trình chiếu toàn màn hình'
  return (
    <button
      className="present-button"
      onClick={mode.toggle}
      title={title}
      aria-label={title}
      aria-pressed={mode.presenting}
    >
      {mode.presenting ? <Minimize2 /> : <Maximize2 />}
      <span>{mode.presenting ? 'Thoát' : 'Trình chiếu'}</span>
    </button>
  )
}

export function useSlideKeys(enabled: boolean, previous: string, next: string) {
  useEffect(() => {
    if (!enabled) return
    const change = (e: KeyboardEvent) => {
      if (
        e.defaultPrevented ||
        e.metaKey ||
        e.altKey ||
        e.ctrlKey ||
        e.shiftKey ||
        document.querySelector('dialog[open]')
      )
        return
      if (
        e.target instanceof HTMLElement &&
        (e.target.isContentEditable ||
          e.target.closest('input,textarea,select,[role="slider"],[role="application"]'))
      )
        return
      const url =
        e.key === 'ArrowLeft' || e.key === 'PageUp'
          ? previous
          : e.key === 'ArrowRight' || e.key === 'PageDown'
            ? next
            : ''
      if (url) {
        e.preventDefault()
        location.hash = url
      }
    }
    window.addEventListener('keydown', change)
    return () => window.removeEventListener('keydown', change)
  }, [enabled, previous, next])
}
