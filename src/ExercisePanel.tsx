import { useEffect } from 'react'
import { CircleCheck, PencilLine } from 'lucide-react'
import { answerKey, type CourseLesson } from './catalog'
import type { Store } from './progress'
import { batchesFor, paths } from './path'
import { Parts } from './book/Parts'
import { Gallery, LessonGuide, Reference, Reminder, ReadingPassage } from './book/Guide'
import { questionFigure } from './book/program'
import { GrammarPanel } from './grammar/GrammarPanel'
import { Practice, TeachingPrompt } from './Practice'
import { reviewReason } from './attempts'
import './sessions.css'

export function exercisePage(l: CourseLesson, tab: number, q?: number) {
  const batches = batchesFor(l, tab)
  const index = Math.max(
    0,
    batches.findIndex((group) => q !== undefined && group.includes(q)),
  )
  return {
    batches,
    index,
    current: batches[index],
    previous: batches[index - 1]?.[0],
    next: batches[index + 1]?.[0],
  }
}

// Both rooms use the same questions, figures and feedback. Only the room
// determines which set to open next and whether to remember a lesson cursor.
export function ExercisePanel({
  lesson,
  tab,
  q,
  store,
  link,
  guide,
  presenting = false,
  atHome = false,
}: {
  lesson: CourseLesson
  tab: number
  q?: number
  store: Store
  link: (q: number) => string
  guide?: number
  presenting?: boolean
  atHome?: boolean
}) {
  const { id, tasks } = lesson
  const block = paths[id][tab]
  const { batches, index, current } = exercisePage(lesson, tab, q)
  const active = current[0]
  const number = (i: number) => i + 2 - block.range![0]
  const grammar = block.grammarBefore !== undefined ? lesson.grammar : undefined
  const picture = questionFigure(lesson, block, active)
  const chartName = picture.reference || picture.figure
  const activeChart = tasks[active].chart ?? block.chart
  const illustrated = !!chartName || !!activeChart
  const directions = block.parts.filter((p) => typeof p === 'string' || p.kind !== 'figure')
  const intro = directions.filter((p) => typeof p === 'string')
  const aids = directions.filter((p) => typeof p !== 'string')
  const split =
    guide !== undefined ||
    !!grammar ||
    !!block.workshop ||
    illustrated ||
    aids.length > 0 ||
    id === '9-2'
  const progress = store.progress
  useEffect(() => {
    if (q === undefined || presenting || q === active) return
    const el = document.getElementById('question-' + q)
    if (el && el.getBoundingClientRect().bottom > innerHeight)
      el.scrollIntoView({ block: 'center' })
  }, [q, active, presenting])
  return (
    <>
      {!grammar && !block.workshop && guide === undefined && !atHome && (
        <Reminder lesson={lesson} tab={tab} />
      )}
      <div
        className={
          'drill-grid' + (split ? ' split' : '') + (guide !== undefined ? ' paired-guide' : '')
        }
      >
        {split && (
          <div className="drill-left">
            {guide !== undefined ? (
              <>
                <LessonGuide lesson={lesson} tab={guide} />
                <Reference lesson={lesson} tab={guide} />
              </>
            ) : grammar ? (
              <GrammarPanel grammar={grammar} />
            ) : !block.chart && !block.workshop && id === '9-2' ? (
              <ReadingPassage text={lesson.example} />
            ) : illustrated ? (
              <Gallery names={chartName ? [chartName] : undefined} chart={activeChart} />
            ) : (
              aids.length > 0 && <Parts items={aids} />
            )}
            {block.workshop && guide === undefined && (
              <Reminder lesson={lesson} tab={tab} question={active} />
            )}
          </div>
        )}
        <div className="drill-right" key={active}>
          {guide !== undefined && (
            <div className="paired-label">
              <PencilLine size={16} />
              {block.workshop ? 'Vận dụng' : block.title.replace(/^Thực hành · .*/, 'Thực hành')}
            </div>
          )}
          {guide !== undefined && block.workshop && (
            <div className="paired-tip">{lesson.workshop.tip}</div>
          )}
          {intro.length > 0 && !illustrated && guide === undefined && <Parts items={intro} />}
          {directions.length > 0 && (illustrated || guide !== undefined) && (
            <Parts items={directions} />
          )}
          {batches.length > 1 && (
            <nav className="question-selector batch-selector" aria-label="Chọn nhóm câu">
              {batches.map((group, j) => {
                const submitted =
                  !presenting && group.every((n) => progress.answers[answerKey(id, n)]?.submitted)
                const retry =
                  !presenting &&
                  group.some((n) => reviewReason(tasks[n], progress.answers[answerKey(id, n)]))
                const started =
                  !presenting && group.some((n) => progress.answers[answerKey(id, n)]?.draft)
                const label =
                  group.length > 1
                    ? number(group[0]) + '–' + number(group.at(-1)!)
                    : String(number(group[0]))
                return (
                  <a
                    key={j}
                    href={link(group[0])}
                    aria-current={j === index ? 'step' : undefined}
                    className={retry ? 'retry' : submitted ? 'complete' : started ? 'started' : ''}
                    aria-label={
                      'Câu ' +
                      label +
                      (retry ? ' cần xem lại' : submitted ? ' đã nộp' : started ? ' đang làm' : '')
                    }
                  >
                    {submitted && !retry && <CircleCheck size={13} />}
                    {label}
                  </a>
                )
              })}
            </nav>
          )}
          <div
            className={
              'question-batch' +
              (current.length > 1 ? ' together' : '') +
              (split ? '' : ' wide-batch')
            }
          >
            {current.map((n) =>
              presenting ? (
                <TeachingPrompt key={n} lesson={lesson} index={n} number={number(n)} />
              ) : (
                <Practice
                  key={n}
                  lesson={lesson}
                  index={n}
                  number={number(n)}
                  store={store}
                  atHome={atHome}
                  compact={current.length > 1}
                />
              ),
            )}
          </div>
        </div>
      </div>
    </>
  )
}
