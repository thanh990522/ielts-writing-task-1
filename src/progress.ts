import { useEffect, useState } from 'react'

import { reconcile, restoreLearning } from './path'
import type { Response } from './attempts'
export type Learning = {
  grammar?: import('./grammarCourse/model.ts').CourseLog
  skills?: Record<string, import('./skillBank.ts').SkillDraft>
  exams?: import('./exam.ts').ExamLog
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
const guestKey = 'ielts-studio-v1'
export const progressKey = (id?: string) => (id ? 'hct-study-' + id : guestKey)

export function copyGuest(id: string) {
  const own = progressKey(id)
  const guest = localStorage.getItem(guestKey)
  if (guest && !localStorage.getItem(own)) localStorage.setItem(own, guest)
}

export function useProgress(id?: string) {
  const key = progressKey(id)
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
  }, [progress, key])
  function update(patch: Partial<Learning>) {
    set((previous) => {
      const next = { ...previous, ...patch }
      return patch.read || patch.answers ? reconcile(next) : next
    })
  }
  return { progress, update, failed }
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
