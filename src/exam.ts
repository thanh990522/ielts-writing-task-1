import { papers } from './essay/models.ts'
import { reportLessons, essayLessons, type Chart } from './catalog.ts'
import { instruction } from './book/blocks.ts'
export type Format = 'both' | 'first' | 'second'
export const formats = {
  both: { title: 'Cả hai task', minutes: 60, parts: [0, 1] },
  first: { title: 'Task 1', minutes: 20, parts: [0] },
  second: { title: 'Task 2', minutes: 40, parts: [1] },
}
function report(lesson: string, index: number, chart: Chart, title: string, question: string) {
  const model = reportLessons.find((l) => l.id === lesson)!.tasks[index]
  return {
    lesson,
    chart,
    title,
    prompt: question + ' ' + instruction,
    answer: model.answer,
    why: model.why,
    min: 150,
  }
}
const charts = [
  report(
    '6-3',
    3,
    'line',
    'Biểu đồ đường',
    'The graph shows the numbers of passengers travelling by bus and rail in a city between 2016 and 2022.',
  ),
  report(
    '8-2',
    10,
    'bar',
    'Biểu đồ cột',
    'The chart shows how many students in two age groups were members of three school clubs in 2023.',
  ),
  report(
    '9-3',
    4,
    'pie',
    'Biểu đồ tròn',
    'The charts show how a household divided its budget among four categories in 2010 and 2020.',
  ),
  report(
    '8-3',
    12,
    'process',
    'Quy trình',
    'The diagram illustrates the process of recycling plastic bottles.',
  ),
  report(
    '8-4',
    21,
    'mixed',
    'Biểu đồ kết hợp',
    'The charts show the number of guests at a hotel and the proportion of returning visitors from 2018 to 2021.',
  ),
  report(
    '9-4',
    5,
    'map',
    'Bản đồ',
    'The maps show how the town of Riverside changed between 2000 and 2020.',
  ),
]
export const exams = papers.map((p, i) => ({
  id: p.id,
  name: 'Đề ' + String(i + 1).padStart(2, '0'),
  tasks: [
    charts[i],
    {
      lesson: essayLessons.find((l) => l.tasks.some((t) => t.report && t.prompt === p.prompt))!.id,
      chart: undefined,
      title: p.type + ' · ' + p.topic,
      prompt: p.prompt,
      answer: p.answer,
      why: p.why,
      min: 250,
    },
  ],
}))
export type Exam = (typeof exams)[number]
export type Attempt = {
  id: string
  exam: string
  format: Format
  started: number
  deadline: number
  part: number
  text: string[]
  notes: string[]
  checked: string[]
  finished?: number
}
export type ExamLog = { active?: Attempt; history: Attempt[] }
export function startAttempt(exam: string, format: Format, now: number): Attempt {
  return {
    id: now.toString(36),
    exam,
    format,
    started: now,
    deadline: now + formats[format].minutes * 60000,
    part: formats[format].parts[0],
    text: ['', ''],
    notes: ['', ''],
    checked: [],
  }
}
export function remaining(a: Attempt, now: number) {
  return Math.max(0, Math.ceil((a.deadline - now) / 1000))
}
export function finish(log: ExamLog, now: number): ExamLog {
  const a = log.active
  if (!a) return log
  return { history: [{ ...a, finished: Math.min(now, a.deadline) }, ...log.history].slice(0, 20) }
}
export const allowed = (paper: Exam, format: Format, closed: string[]) =>
  formats[format].parts.every((i) => !closed.includes(paper.tasks[i].lesson))
export function changeAttempt(
  log: ExamLog,
  patch: Partial<Pick<Attempt, 'text' | 'notes' | 'part'>>,
  now: number,
) {
  if (!log.active) return log
  if (!remaining(log.active, now)) return finish(log, now)
  return { ...log, active: { ...log.active, ...patch } }
}
export function exportText(a: Attempt, paper: Exam) {
  return [
    'IELTS with HCT · Academic Writing · ' + paper.name,
    ...formats[a.format].parts.flatMap((i) => [
      'Task ' + (i + 1),
      paper.tasks[i].prompt,
      a.text[i] || 'Chưa viết',
    ]),
  ].join('\n\n')
}
