import { useEffect, useState } from 'react'

import type { Assessment } from './ai/assess'
import { reconcile, restoreLearning } from './path'
import type { Response } from './attempts'
export type Learning = {
  done: string[]
  saved: number[]
  notes: Record<string, string>
  answers: Record<string, Response>
  dates: string[]
  last?: string
  read?: string[]
  cursor?: Record<string, string>
  question?: Record<string, number>
  name: string
  list: boolean
}
const initial: Learning = {
  done: [],
  saved: [],
  notes: {},
  answers: {},
  dates: [],
  name: 'Học viên',
  list: false,
}
const key = 'ielts-studio-v1'

export function useProgress() {
  const [progress, set] = useState<Learning>(() => {
    try {
      const data = { ...initial, ...JSON.parse(localStorage.getItem(key) || '{}') } as Learning
      return restoreLearning(data)
    } catch {
      return initial
    }
  })
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(progress))
      setFailed(false)
    } catch {
      setFailed(true)
    }
  }, [progress])
  function update(patch: Partial<Learning>) {
    set((previous) => {
      const next = { ...previous, ...patch }
      return patch.read || patch.answers ? reconcile(next) : next
    })
  }
  function saveAI(id: string, submitted: string, ai: Assessment) {
    set((prev) => {
      const response = prev.answers[id]
      if (response?.submitted !== submitted) return prev
      return { ...prev, answers: { ...prev.answers, [id]: { ...response, ai } } }
    })
  }
  return { progress, update, failed, saveAI }
}

export type Store = ReturnType<typeof useProgress>

export function recordDay(dates: string[]) {
  const day = new Date().toDateString()
  return dates.includes(day) ? dates : [...dates, day]
}

export function streak(dates: string[]) {
  const day = new Date()
  if (!dates.includes(day.toDateString())) day.setDate(day.getDate() - 1)
  let count = 0
  while (dates.includes(day.toDateString())) {
    day.setDate(day.getDate() - 1)
    count++
  }
  return count
}
