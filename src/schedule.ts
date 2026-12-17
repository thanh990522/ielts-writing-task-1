import { answerKey, readingKey, lessons, type CourseLesson } from './catalog.ts'
import { classTabs, homeworkTabs, indices, paths, tabLink, tabOrder } from './path.ts'
import type { Learning } from './progress.ts'
import type { Classroom } from './classroom.ts'

export type Meeting = { id: string; title: string; date: string; lessons: string[] }

// Preserve book order (including the reordered antonym exercises), even if IDs change order.
const groups = [
  ['Nhận diện đề và tiêu chí chấm', '1-1'],
  ['Diễn đạt lại câu hỏi', '1-3'],
  ['Cấu trúc mở bài', '2-1'],
  ['Thực hành viết mở bài', '2-4'],
  ['Chọn ý chính cho Overview', '3-1'],
  ['Viết Overview theo dạng đề', '3-4'],
  ['Động từ và mức độ thay đổi', '4-1'],
  ['Diễn tả xu hướng bằng nhiều cách', '4-4'],
  ['Giới từ và thì trong biểu đồ động', '5-1'],
  ['Viết thân bài cho biểu đồ động', '6-1'],
  ['Từ vựng cho biểu đồ tĩnh', '7-1'],
  ['Cấu trúc so sánh', '7-2'],
  ['So sánh và liên kết ý', '8-1'],
  ['Tỷ lệ và luyện viết tổng hợp', '9-1'],
  ['Task 2 · Đọc đề và lập dàn ý', '21-1'],
  ['Task 2 · Diễn đạt lại đề', '22-1'],
  ['Task 2 · Luận điểm và mở bài', '22-3'],
  ['Task 2 · Xây dựng đoạn văn', '23-1'],
  ['Task 2 · Dẫn chứng và phản biện', '23-4'],
  ['Task 2 · Mạch lạc và liên kết', '24-1'],
  ['Task 2 · Kết luận và soát bài', '24-4'],
  ['Task 2 · Quan điểm và thảo luận', '25-1'],
  ['Task 2 · So sánh và đánh giá', '25-3'],
  ['Task 2 · Giải pháp và câu hỏi kép', '25-5'],
]
const startOf = (i: number) =>
  i >= groups.length ? lessons.length : lessons.findIndex((l) => l.id === groups[i][1])
export const defaultPlan: Meeting[] = groups.map(([title, id], i) => ({
  id: 'b' + id,
  title,
  date: '',
  lessons: lessons.slice(startOf(i), startOf(i + 1)).map((l) => l.id),
}))
export const planOf = (c: Classroom) => c.schedule ?? defaultPlan
export const lessonById = new Map(lessons.map((l) => [l.id, l]))
export const members = (meeting: Meeting) => meeting.lessons.map((id) => lessonById.get(id)!)
export const meetingLink = (m: Meeting) => '#buoi-hoc/' + m.id
export function meetingStep(m: Meeting, l: CourseLesson, steps: ReadonlySet<string>) {
  const blocks = paths[l.id]
  for (const i of classTabs(l.id)) {
    const block = blocks[i]
    if (block.range) {
      const q = indices(block.range).find((k) => !steps.has('q' + answerKey(l.id, k)))
      if (q !== undefined) return tabLink(l.id, i, q) + '/buoi/' + m.id
    } else if (!steps.has('r' + readingKey(l.id, i))) return tabLink(l.id, i) + '/buoi/' + m.id
  }
  return tabLink(l.id, 0) + '/buoi/' + m.id
}
export function validateSchedule(input: unknown, dateOK: (s: string) => boolean) {
  const seen = new Set<string>(),
    used = new Set<string>()
  if (!Array.isArray(input) || input.length > lessons.length)
    throw new Error('Lịch học không hợp lệ.')
  return input.map((m: Meeting) => {
    if (
      !m ||
      typeof m.id !== 'string' ||
      !/^[-a-zA-Z0-9_]{1,70}$/.test(m.id) ||
      seen.has(m.id) ||
      typeof m.title !== 'string' ||
      !m.title.trim() ||
      m.title.length > 110 ||
      m.title.includes('@') ||
      typeof m.date !== 'string' ||
      !dateOK(m.date) ||
      !Array.isArray(m.lessons) ||
      !m.lessons.length
    )
      throw new Error(
        'Kiểm tra tên buổi, ngày và danh sách bài. Tên buổi được công khai, hãy bỏ địa chỉ email.',
      )
    seen.add(m.id)
    for (const id of m.lessons) {
      if (!lessonById.has(id) || used.has(id)) throw new Error('Mỗi bài chỉ được xếp vào một buổi.')
      used.add(id)
    }
    return { id: m.id, title: m.title.trim(), date: m.date, lessons: [...m.lessons] }
  })
}

// Never serialize a Learning object. Use stable, type-specific step IDs, not indexes in the timetable.
export const stepMap = Object.fromEntries(
  lessons.map((l) => [
    l.id,
    tabOrder(l.id).flatMap((i) => {
      const { range } = paths[l.id][i]
      return range
        ? indices(range).map((q) => 'q' + answerKey(l.id, q))
        : ['r' + readingKey(l.id, i)]
    }),
  ]),
)
const homeworkIndexes = (id: string) =>
  homeworkTabs(id).flatMap((tab) => indices(paths[id][tab].range!))
const homeworkKeys = new Set(
  lessons.flatMap((l) => homeworkIndexes(l.id).map((i) => 'q' + answerKey(l.id, i))),
)
export const allSteps = new Set(Object.values(stepMap).flat())
export function milestones(p: Learning) {
  return [...allSteps].filter((code) => {
    const key = code.slice(1)
    if (code[0] === 'r')
      return p.read?.includes(key) || p.done.includes(key.slice(0, key.lastIndexOf('-')))
    const a = p.answers[key]
    return a?.submitted || a?.previous
  })
}
export function tally(ids: string[], done: ReadonlySet<string>) {
  let theory = 0,
    read = 0,
    questions = 0,
    submitted = 0
  for (const id of ids)
    for (const step of stepMap[id]) {
      if (homeworkKeys.has(step)) continue
      if (step[0] === 'r') {
        theory++
        if (done.has(step)) read++
      } else {
        questions++
        if (done.has(step)) submitted++
      }
    }
  const total = theory + questions,
    count = read + submitted
  return {
    theory,
    read,
    questions,
    submitted,
    total,
    count,
    percent: total ? Math.floor((count * 100) / total) : 0,
  }
}

// Homework uses the same stable sync IDs but has a separate progress meter.
export function homeworkTally(l: CourseLesson, done: ReadonlySet<string>) {
  const questions = homeworkIndexes(l.id)
  return {
    submitted: questions.filter((q) => done.has('q' + answerKey(l.id, q))).length,
    total: questions.length,
  }
}
