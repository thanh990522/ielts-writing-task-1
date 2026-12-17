import { lazy, memo, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import {
  ArrowUpRight,
  BookOpenText,
  ChartNoAxesCombined,
  ChartPie,
  CheckCheck,
  ChevronLeft,
  ChevronRight,
  Compass,
  Focus,
  GitBranch,
  Layers,
  LockKeyhole,
  Milestone,
  Network,
  PenLine,
  Quote,
  Route,
  SquareFunction,
  Trophy,
  X,
} from 'lucide-react'
import type { Chart, CourseLesson } from '../course'
import { plots } from '../plots'
import { lessons, chapterLink } from '../catalog'
import { paths, tabLink } from '../path'
import { useSchool } from '../school'
import { Parts, Figure, Visual, highlighted } from './Parts'
import type { Part } from './blocks'
import { guideFor, type Guide, advancedRule } from './guides'
const ChartPanel = lazy(() => import('../Charts'))

export function Sheet({
  title,
  children,
  close,
}: {
  title: string
  children: ReactNode
  close: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const node = ref.current!
    node.showModal()
    return () => node.close()
  }, [])
  return (
    <dialog
      ref={ref}
      className="lesson-sheet"
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div>
        <div className="sheet-title">
          <h2>{title}</h2>
          <button className="icon" aria-label="Đóng" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}

export const Gallery = memo(function Gallery({
  names,
  chart,
}: {
  names?: string[]
  chart?: Chart
}) {
  const [page, set] = useState(0)
  if (chart)
    return (
      <div className="gallery lesson-figure">
        <Suspense fallback={<p>Đang mở hình…</p>}>
          <ChartPanel kind={chart} />
        </Suspense>
      </div>
    )
  const pictures = (names ?? []).flatMap((name) =>
    plots[name].map((item, index) => ({ name, index, title: item.title })),
  )
  if (!pictures.length) return null
  const active = pictures[page] ?? pictures[0]
  return (
    <div className="gallery">
      {pictures.length > 1 && (
        <nav className="gallery-options" aria-label="Chọn hình minh họa">
          <button aria-label="Hình trước" disabled={!page} onClick={() => set(page - 1)}>
            <ChevronLeft />
          </button>
          {pictures.map((p, i) => (
            <button key={i} title={p.title} aria-pressed={i === page} onClick={() => set(i)}>
              Hình {i + 1}
            </button>
          ))}
          <button
            aria-label="Hình sau"
            disabled={page >= pictures.length - 1}
            onClick={() => set(page + 1)}
          >
            <ChevronRight />
          </button>
        </nav>
      )}
      <Figure key={active.name + active.index} name={active.name} index={active.index} />
    </div>
  )
})
const branchIcons = [
  [ChartPie, Focus, PenLine, CheckCheck],
  [BookOpenText, Compass, Layers, CheckCheck],
  [ChartNoAxesCombined, ChartPie, Route, Milestone],
  [ChartNoAxesCombined, Focus, SquareFunction, Route],
  [Trophy, Layers, GitBranch, ChartPie],
]
function MapDiagram({ lesson, guide, tab }: { lesson: CourseLesson; guide: Guide; tab: number }) {
  const { closed } = useSchool()
  const icons =
    branchIcons[
      lesson.id === '1-1'
        ? tab === 0
          ? 0
          : 1
        : lesson.id === '3-1'
          ? 2
          : lesson.id === '4-1'
            ? 3
            : 4
    ]
  const center =
    lesson.id === '1-1'
      ? tab === 0
        ? 'Writing Task 1'
        : '4 đoạn văn'
      : lesson.id === '3-1'
        ? 'Overview'
        : lesson.id === '4-1'
          ? 'Biểu đồ động'
          : 'Biểu đồ tĩnh'
  return (
    <div className="branch-map">
      <div className="branch-root">
        <Network />
        {center}
      </div>
      <div className="branch-children">
        {guide.points.map(([title, value, target], i) => {
          const [id, index] = target!.split('/')
          const locked = closed.includes(id),
            Icon = icons[i]
          return (
            <a
              key={i}
              aria-disabled={locked}
              href={
                locked
                  ? undefined
                  : id === lesson.id
                    ? tabLink(id, +index)
                    : chapterLink(lessons.find((l) => l.id === id)!.chapterIndex)
              }
              className={'branch branch-' + i}
            >
              <span>
                <Icon />
              </span>
              {locked ? <LockKeyhole /> : <ArrowUpRight />}
              <strong>{title}</strong>
              <small>{value}</small>
            </a>
          )
        })}
      </div>
    </div>
  )
}

function Points({ guide, essay = false }: { guide: Guide; essay?: boolean }) {
  return (
    <ol className="guide-points">
      {guide.points.map(([title, value], i) => (
        <li key={i}>
          <span>{String(i + 1).padStart(2, '0')}</span>
          <div>
            <b>{title}</b>
            <div>{highlighted(value, essay)}</div>
          </div>
        </li>
      ))}
    </ol>
  )
}
function Rule({ guide, advanced = false }: { guide: Pick<Guide, 'rule'>; advanced?: boolean }) {
  return (
    <div className="rule-card">
      <div>
        <SquareFunction />
        {advanced ? 'Cấu trúc nâng cao' : 'Ghi nhớ'}
      </div>
      <strong>
        {guide.rule
          .split(/( \+ | ↔ | → )/)
          .map((part, i) => (i % 2 ? <i key={i}>{part}</i> : part))}
      </strong>
    </div>
  )
}

export function Reference({ lesson, tab }: { lesson: CourseLesson; tab: number }) {
  const block = paths[lesson.id][tab]
  const guide = guideFor(lesson, tab)
  // The main guide already draws the figures and some diagrams.
  const items: Part[] = block.parts.filter(
    (p) =>
      typeof p === 'string' ||
      (p.kind !== 'figure' && (p.kind !== 'visual' || p.name !== guide?.diagram)),
  )
  if (!block.chart && lesson.id === '6-1')
    items.push({ kind: 'sample', text: lesson.tasks[0].answer, label: 'Bài viết hoàn chỉnh' })
  if (!items.length) return null
  return (
    <section className="guide-detail">
      <Parts items={items} />
    </section>
  )
}

export function GuideHeading({ lesson, tab }: { lesson: CourseLesson; tab: number }) {
  const guide = guideFor(lesson, tab)!
  return (
    <div className="guide-heading">
      <h2>{guide.title}</h2>
    </div>
  )
}

export function LessonGuide({ lesson, tab }: { lesson: CourseLesson; tab: number }) {
  const guide = guideFor(lesson, tab)!
  const { diagram, charts } = guide
  const chart = paths[lesson.id][tab].chart
  const hasChart = !!charts || !!chart
  const visual = diagram === 'types' || diagram === 'trends' || diagram === 'bands'
  return (
    <div
      className={
        'guide-content reading ' +
        (hasChart ? 'guide-split' : diagram ? 'diagram-' + diagram : 'guide-steps')
      }
    >
      {hasChart ? (
        <Gallery names={charts} chart={chart} />
      ) : visual ? (
        <Visual name={diagram} />
      ) : diagram === 'map' ? (
        <MapDiagram lesson={lesson} guide={guide} tab={tab} />
      ) : (
        <Points guide={guide} essay={!!lesson.essayGuides} />
      )}
      <div className="guide-notes">
        {(hasChart || visual) && <Points guide={guide} essay={!!lesson.essayGuides} />}
        <Rule guide={guide} advanced={advancedRule(lesson, tab)} />
        {guide.example && (
          <div className="example-line">
            <Quote />
            <div>{highlighted(guide.example, !!lesson.essayGuides)}</div>
          </div>
        )}
      </div>
    </div>
  )
}

export function Reminder({
  lesson,
  tab,
  question,
}: {
  lesson: CourseLesson
  tab: number
  question?: number
}) {
  const blocks = paths[lesson.id]
  if (blocks[tab].workshop) {
    const w = lesson.workshop
    return (
      <div className="quick-rule workshop-rule reading">
        <Rule guide={w} advanced={w.advanced} />
        <p>{w.tip}</p>
        {lesson.essayGuides && question !== undefined && lesson.tasks[question].report ? (
          <Points guide={lesson.essayGuides[1]} essay />
        ) : (
          <div className="example-line">
            <Quote />
            <div>{highlighted(w.example, !!lesson.essayGuides)}</div>
          </div>
        )}
      </div>
    )
  }
  const index = blocks
    .slice(0, tab)
    .map((b) => !b.range)
    .lastIndexOf(true)
  const guide = guideFor(lesson, index)
  if (!guide) return null
  return (
    <div className="rule-line">
      <SquareFunction />
      <b>{advancedRule(lesson, index) ? 'Cấu trúc nâng cao' : 'Ghi nhớ'}</b>
      <span>{guide.rule}</span>
    </div>
  )
}

/** Keep a paragraph in view while students move between evidence questions. */
export function ReadingPassage({ text }: { text: string }) {
  const [page, choose] = useState(0)
  const parts = text.split(/\n\n/)
  return (
    <div className="reading passage">
      <nav className="gallery-options" aria-label="Chọn đoạn văn">
        {parts.map((_, i) => (
          <button key={i} aria-pressed={page === i} onClick={() => choose(i)}>
            {['Mở bài', 'Overview', 'Thân bài 1', 'Thân bài 2'][i] ?? 'Đoạn ' + (i + 1)}
          </button>
        ))}
      </nav>
      <p lang="en">{highlighted(parts[page])}</p>
    </div>
  )
}
