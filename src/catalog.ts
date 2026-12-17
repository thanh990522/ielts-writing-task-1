// Register learning content here. Keys 1–18 belong to current and legacy Task 1 material.
import {
  chapters as reports,
  lessons as reportBase,
  twoDigits,
  type CourseLesson,
} from './course.ts'
import { essayUnits } from './essay/units.ts'
export * from './course.ts'
import { withGrammar } from './grammar/index.ts'
export const reportLessons = reportBase.map(withGrammar)
export const chapters = [...reports, ...essayUnits]
export const isEssayChapter = (i: number) => i >= reports.length
export const chapterKey = (i: number) =>
  isEssayChapter(i) ? essayUnits[i - reports.length].id - 1 : i
export const chapterLabel = (i: number) =>
  isEssayChapter(i)
    ? 'Task 2 · Chương ' + twoDigits(i + 1 - reports.length)
    : 'Chương ' + twoDigits(i + 1)
export const chapterLink = (i: number) => '#chuong/' + (chapterKey(i) + 1)
export const chapterIndexFor = (id: string) =>
  chapters.findIndex((_, i) => chapterKey(i) + 1 === Number(id))

const essayBase: CourseLesson[] = essayUnits.flatMap((chapter, c) =>
  chapter.lessons.map((item, index) => {
    const { intro, focus, check, practice, homework, title, tip } = item
    const lessonNumber =
      1 + index + essayUnits.slice(0, c).reduce((n, ch) => n + ch.lessons.length, 0)
    const lessonLabel = 'Lesson ' + twoDigits(lessonNumber)
    const id = chapter.id + '-' + (index + 1)
    return {
      id,
      index,
      chapterIndex: reports.length + c,
      chapter,
      lessonLabel,
      lessonNumber,
      numberedTitle: 'Task 2 · ' + lessonLabel + ' · ' + title,
      title,
      tip,
      steps: [intro.rule, focus.rule],
      example: focus.example,
      tasks: [check, ...practice, ...homework].map((t) => ({ ...t, essay: true })),
      workshop: {
        title,
        tip,
        practice,
        homework,
        rule: focus.rule,
        example: focus.example,
        advanced: !!focus.advanced,
      },
      start: 1,
      bookQuestions: 0,
      topics: [],
      plots: [],
      essayGuides: [intro, focus],
    }
  }),
)
export const essayLessons = essayBase.map(withGrammar)
export const lessons: CourseLesson[] = [...reportLessons, ...essayLessons]
export const taskCount = lessons.reduce((n, l) => n + l.tasks.length, 0)
export const writingCourses: {
  id: string
  name: string
  lessons: CourseLesson[]
  summary: string
}[] = [
  {
    id: 'task-1',
    name: 'Writing Task 1',
    lessons: reportLessons,
    summary: 'Phân tích biểu đồ, quy trình và bản đồ',
  },
  {
    id: 'task-2',
    name: 'Writing Task 2',
    lessons: essayLessons,
    summary: 'Xây dựng lập luận và viết bài luận',
  },
]
