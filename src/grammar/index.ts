import type { CourseLesson } from '../course.ts'
import { taskOne } from './reports.ts'
import { taskTwo } from './essays.ts'
import type { Placement } from './schema.ts'

const mapping: Record<string, Placement> = { ...taskOne, ...taskTwo }
// Append storage keys so old answer links and the established homework indices still work.
// The teaching sequence inserts these two questions at the point specified by the author.
export function withGrammar(lesson: CourseLesson): CourseLesson {
  const grammar = mapping[lesson.id]
  return grammar
    ? {
        ...lesson,
        grammar,
        tasks: [
          ...lesson.tasks,
          ...grammar.questions.map((t) => ({ ...t, essay: !!lesson.essayGuides })),
        ],
      }
    : lesson
}
