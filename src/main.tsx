import {
  useMemo,
  useState,
  useEffect,
  useRef,
  lazy,
  Suspense,
  type CSSProperties,
  type ReactNode,
} from 'react'
import { createRoot } from 'react-dom/client'
import {
  LayoutDashboard,
  Timer,
  ChartNoAxesCombined,
  Feather,
  Users,
  CloudOff,
  ListRestart,
  BookOpen,
  NotebookPen,
  Bookmark,
  PencilLine,
  ShieldCheck,
  ClipboardList,
  LockKeyhole,
  PanelLeft,
  Search,
  Flame,
  ChevronDown,
  ChevronRight,
  ArrowRight,
  ArrowLeft,
  Layers3,
  GraduationCap,
  BookOpenText,
  LayoutGrid,
  List,
  X,
  Check,
  Trophy,
  CircleCheck,
  Menu,
  FilePenLine,
  Target,
  SlidersHorizontal,
} from 'lucide-react'
import {
  chapterIndexFor,
  chapterLabel,
  chapterLink,
  chapterKey,
  isEssayChapter,
  reportLessons,
  answerKey,
  chapters,
  lessons,
  taskCount,
  twoDigits,
  lessonRange,
  type CourseLesson,
} from './catalog'
import { useProgress, streak, type Store } from './progress'
import Study, { ClosedLesson } from './Study'
import ReviewList from './ReviewList'
import { findReviews } from './attempts'
import { School, useSchool } from './school'
import {
  assigned,
  statsFor,
  formatDue,
  assignmentLink,
  resolveHomework,
  homeSets,
} from './classroom'
import {
  canonicalLink,
  paths,
  classQuestionCount,
  homeworkTabs,
  homeworkLink,
  indices,
  tabLink,
  nextLessonIn,
  resumeLink,
  progressOf,
  lessonMeter,
  currentStep,
} from './path'
import { useEnrollment, loadAccess, profileId } from './Enrollment'
import { SessionPlan } from './Meetings'
import { planOf } from './schedule'
import { Homework, HomeworkRoom } from './Homework'
import '@fontsource/be-vietnam-pro/400.css'
import '@fontsource/be-vietnam-pro/500.css'
import '@fontsource/be-vietnam-pro/600.css'
import '@fontsource/be-vietnam-pro/700.css'
import '@fontsource/be-vietnam-pro/800.css'
import './styles.css'
import './book/book.css'
import './hct.css'
import './teaching.css'
import './classroom.css'
import './workshops.css'
import './academy.css'
import { skillBank } from './skillBank'
import { Academy, EssayHome } from './Academy'
import { ExamRoom, useDeadline } from './ExamRoom'
import { usePresentation } from './Presentation'
import { units, bookUnit } from './book/blocks'
import { grammarText } from './grammar/schema'
import { searchText } from './book/program'

import {
  course as grammarCourse,
  matching,
  label as grammarLabel,
  validGrammarId,
} from './grammarCourse'
import { url as grammarUrl } from './grammarCourse/model'
const unitStyle = (index: number) => styleFor([0, 2, 3, 4][index])

const GrammarCourse = lazy(() => import('./grammarCourse/GrammarCourse'))
const SkillRoom = lazy(() => import('./SkillRoom'))
const Admin = lazy(() => import('./Admin'))
const links = [
  ['tong-quan', 'Tổng quan', LayoutDashboard],
  ['task-1', 'Writing Task 1', ChartNoAxesCombined],
  ['task-2', 'Writing Task 2', Feather],
  ['grammar', 'Grammar for IELTS', BookOpenText],
  ['luyen-thi', 'Phòng luyện thi', Timer],
  ['luyen-tap', 'Luyện theo bài', PencilLine],
  ['homework', 'Homework', ClipboardList],
  ['on-lai', 'Câu cần ôn', ListRestart],
  ['da-luu', 'Đã lưu', Bookmark],
  ['ghi-chu', 'Ghi chú', NotebookPen],
] as const
const theme = [
  ['#007c70', '#d6f6ed'],
  ['#2368bc', '#dfedff'],
  ['#b25e08', '#ffedcf'],
  ['#7f49c1', '#eee5ff'],
  ['#218664', '#dcf6e4'],
  ['#038797', '#d8f5f7'],
  ['#4b61b7', '#e3eaff'],
  ['#c55042', '#ffe5df'],
  ['#98721a', '#fff2c8'],
]
const filters = ['Tất cả chương', 'Chưa học', 'Đang học', 'Đã hoàn thành', 'Theo chuyên đề']
const styleFor = (index: number) =>
  ({
    '--accent': theme[index % 9][0],
    '--pale': theme[index % 9][1],
    '--x': 50 * (index % 3) + '%',
    '--y': 50 * Math.floor((index % 9) / 3) + '%',
  }) as CSSProperties
const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
const pathFor = chapterLink

function Sidebar({
  reviewCount,
  route,
  current,
  store,
  close,
}: {
  route: string
  reviewCount: number
  current: number
  store: Store
  close: () => void
}) {
  const { progress } = store
  const grammar = route === 'grammar' ? grammarCourse(progress.grammar) : undefined
  const count = grammar?.complete ?? progress.done.length
  const percent = grammar?.pc ?? progressOf(lessons, progress)
  const pending = assigned(useSchool()).filter((h) => !statsFor(h, progress).complete).length
  return (
    <aside className="sidebar">
      <a className="brand" href="#tong-quan" onClick={close}>
        <img src="./logo.svg" alt="" />
        <span>
          IELTS <em>with</em> <strong>HCT</strong>
        </span>
      </a>
      <nav
        onClick={(e) => {
          if ((e.target as Element).closest('a')) close()
        }}
      >
        <div className="side-links">
          {links.map(([slug, title, Icon]) => (
            <a
              href={'#' + slug}
              key={slug}
              className={
                (current >= 0 ? (isEssayChapter(current) ? 'task-2' : 'task-1') : route) === slug
                  ? 'active'
                  : ''
              }
            >
              <Icon />
              {title}
              {slug === 'homework' && pending > 0 && (
                <small className="review-badge">{pending}</small>
              )}
              {slug === 'on-lai' && reviewCount > 0 && (
                <small className="review-badge">{reviewCount}</small>
              )}
              {slug === 'da-luu' && progress.saved.length > 0 && (
                <small>{progress.saved.length}</small>
              )}
            </a>
          ))}
        </div>
        <div className="side-links resources">
          {skillBank
            .filter((s) => s.activities.length)
            .map((s) => (
              <a key={s.id} href={'#ky-nang/' + s.id}>
                <BookOpen />
                {s.title}
              </a>
            ))}
          <a href="#buoi-hoc" className={route === 'buoi-hoc' ? 'active' : ''}>
            <Users /> Lớp học
          </a>
          <a href="#admin" className={route === 'admin' ? 'active' : ''}>
            <ShieldCheck />
            Quản trị
          </a>
        </div>
      </nav>
      <a href={grammar ? '#grammar' : '#tien-do'} className="progress-box">
        <div className="between-row">
          <span>
            <Trophy size={18} /> {grammar ? 'Grammar' : 'Writing'}
          </span>
          <b>{percent}%</b>
        </div>
        <progress value={percent} max="100" />
        <small>
          {count}/{grammar?.list.length ?? lessons.length} bài đã hoàn thành
        </small>
      </a>
    </aside>
  )
}

function Hero({ store }: { store: Store }) {
  const { progress } = store
  const { closed } = useSchool()
  const available = reportLessons.filter((l) => !closed.includes(l.id))
  const last = nextLessonIn(available, progress)
  return (
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow">
          <GraduationCap size={23} /> IELTS ACADEMIC
        </div>
        <h1>
          Writing <span>Task 1</span>
        </h1>
        <div className="stats">
          <span>
            <Layers3 />
            {units.length} chuyên đề
          </span>
          <span>
            <BookOpen />
            {reportLessons.length} bài học
          </span>
          <span>
            <PencilLine />
            {reportLessons.reduce((sum, l) => sum + classQuestionCount(l), 0)} câu
          </span>
        </div>
        {available.length > 0 && (
          <a className="start" href={last ? resumeLink(last, progress) : '#hoc/' + available[0].id}>
            {!last ? 'Ôn tập lại' : progress.last ? 'Tiếp tục học' : 'Bắt đầu học'}{' '}
            <ArrowRight size={19} />
          </a>
        )}
      </div>
      <div className="rings" aria-hidden="true" />
      <img className="hero-art" src="./course.webp" alt="Sách mở, bút máy và các biểu đồ IELTS" />
    </section>
  )
}

function Save({ index: chapterIndex, store }: { index: number; store: Store }) {
  const {
    progress: { saved },
    update,
  } = store
  const index = chapterKey(chapterIndex)
  const active = saved.includes(index)
  return (
    <button
      className={'save icon' + (active ? ' saved' : '')}
      aria-pressed={active}
      title={active ? 'Bỏ lưu chương' : 'Lưu chương'}
      onClick={() =>
        update({ saved: active ? saved.filter((n) => n !== index) : [...saved, index] })
      }
    >
      <Bookmark fill={active ? 'currentColor' : 'none'} />
    </button>
  )
}

function UnitOverview({ store, index }: { store: Store; index: number }) {
  const unit = units[index]
  const members = lessons.filter((l) => bookUnit(l.chapterIndex) === index)
  const { closed } = useSchool()
  const available = members.filter((l) => !closed.includes(l.id))
  const current = nextLessonIn(available, store.progress)
  return (
    <>
      <a className="text" href="#task-1">
        <ArrowLeft />
        Lộ trình học
      </a>
      <div className="chapter-heading" style={unitStyle(index)}>
        <div>
          <strong>
            Chuyên đề {twoDigits(index + 1)} · {unit.en}
          </strong>
          <h1>{unit.name}</h1>
          <p>
            {members.length} bài học · {members.reduce((s, l) => s + classQuestionCount(l), 0)} câu
            luyện tập
          </p>
          <progress
            className="unit-progress"
            value={progressOf(members, store.progress)}
            max={100}
            aria-label="Tiến độ chuyên đề"
          />
          {available.length ? (
            <a className="primary" href={resumeLink(current || available[0], store.progress)}>
              {!current
                ? 'Ôn lại'
                : store.progress.cursor?.[current.id] || progressOf(members, store.progress) > 0
                  ? 'Học tiếp'
                  : 'Bắt đầu học'}
              <ArrowRight />
            </a>
          ) : (
            <span className="lock-label">
              <LockKeyhole />
              Đang đóng
            </span>
          )}
        </div>
        <div className="art" />
      </div>
      {unit.chapters.map((c) => (
        <div key={c}>
          <div className="section-title">
            <h2>{chapters[c - 1].title}</h2>
            <Save index={c - 1} store={store} />
          </div>
          <LessonList
            members={members.filter((l) => l.chapterIndex + 1 === c)}
            mode="hoc"
            store={store}
          />
        </div>
      ))}
    </>
  )
}

function UnitCards({ store }: { store: Store }) {
  const { progress } = store
  const { closed } = useSchool()
  return (
    <div className={'unit-cards' + (progress.list ? ' vertical' : '')}>
      {units.map((u, i) => {
        const members = lessons.filter((l) => bookUnit(l.chapterIndex) === i)
        const pc = progressOf(members, progress)
        const available = members.filter((l) => !closed.includes(l.id))
        const start = nextLessonIn(available, progress) ?? available[0]
        return (
          <div className="unit-card" key={u.start} style={unitStyle(i)}>
            <a href={'#bai/' + (i + 1)} className="card-image">
              <div>
                <div className="unit-no">
                  Chuyên đề {twoDigits(i + 1)} <span>· {u.en}</span>
                </div>
                <h3>{u.name}</h3>
                <div className="stats">
                  <span>
                    <BookOpenText />
                    {lessonRange(members)}
                  </span>
                  <span>
                    <PencilLine />
                    {members.reduce((sum, l) => sum + classQuestionCount(l), 0)} câu
                  </span>
                </div>
              </div>
              <div className="art" />
            </a>
            <div className="unit-foot">
              <a href={'#bai/' + (i + 1)}>
                Mục lục <ChevronRight size={16} />
              </a>
              <progress max="100" value={pc} aria-label={'Tiến độ bài ' + (i + 1)} />
              <small>{pc}%</small>
              {start ? (
                <a href={resumeLink(start, progress)} className="text">
                  {pc === 100 ? 'Ôn lại' : pc ? 'Học tiếp' : 'Vào học'} <ArrowRight />
                </a>
              ) : (
                <span className="lock-label">
                  <LockKeyhole />
                  Đóng
                </span>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

function LearningSummary({ store }: { store: Store }) {
  const { progress } = store
  const school = useSchool()
  const unlocked = lessons.filter((l) => !school.closed.includes(l.id))
  const current = nextLessonIn(unlocked, progress)
  const work = assigned(school)
    .map((h) => ({ h, ...statsFor(h, progress) }))
    .filter((w) => !w.complete)
    .sort((a, b) => (a.h.due || 'z').localeCompare(b.h.due || 'z'))[0]
  if (!work && !progress.last) return null
  const pc = progressOf(lessons, progress)
  const reviews = findReviews(progress.answers).filter(
    (r) => !school.closed.includes(r.lesson.id),
  ).length
  return (
    <section className="learning-summary" aria-label="Kế hoạch học tập">
      <a href="#tien-do" className="learning-progress">
        <span className="progress-ring" style={{ '--value': pc + '%' } as CSSProperties}>
          <Trophy />
        </span>
        <span>
          <small>Toàn khóa</small>
          <strong>{pc}% đã học</strong>
        </span>
      </a>
      {current && (
        <a href={resumeLink(current, progress)}>
          <span className="summary-icon">
            <BookOpenText />
          </span>
          <span>
            <small>
              {progress.cursor?.[current.id] ? 'Đang học' : 'Kế tiếp'} ·{' '}
              {current.essayGuides ? 'Task 2' : 'Task 1'} · {current.lessonLabel}
            </small>
            <strong>{current.title}</strong>
          </span>
          <ChevronRight />
        </a>
      )}
      {work ? (
        <a href={assignmentLink(work.h, work.question)}>
          <span className="summary-icon due">
            <ClipboardList />
          </span>
          <span>
            <small>Homework · {work.late ? 'Quá hạn' : formatDue(work.h.due)}</small>
            <strong>{work.h.title}</strong>
          </span>
          <ChevronRight />
        </a>
      ) : (
        reviews > 0 && (
          <a href="#on-lai">
            <span className="summary-icon due">
              <ListRestart />
            </span>
            <span>
              <small>Ôn tập</small>
              <strong>{reviews} câu cần xem lại</strong>
            </span>
            <ChevronRight />
          </a>
        )
      )}
    </section>
  )
}

function Overview({ store, bookmarks = false }: { store: Store; bookmarks?: boolean }) {
  const [filter, setFilter] = useState(bookmarks ? 0 : 4)
  const { progress, update } = store
  const shown = chapters
    .map((chapter, i) => {
      const members = lessons.filter((l) => l.chapterIndex === i)
      const pc = progressOf(members, progress)
      const started = members.some(
        (l) =>
          l.id === progress.last || l.tasks.some((_, n) => progress.answers[answerKey(l.id, n)]),
      )
      const status = pc === 100 ? 3 : pc || started ? 2 : 1
      return {
        chapter,
        i,
        pc,
        status,
        range: lessonRange(members),
        count: members.reduce((total, l) => total + classQuestionCount(l), 0),
      }
    })
    .filter(({ i, status }) =>
      bookmarks
        ? progress.saved.includes(chapterKey(i))
        : !isEssayChapter(i) && (filter === 4 || filter === 0 || status === filter),
    )
  return (
    <>
      {!bookmarks && (
        <>
          <Hero store={store} />
        </>
      )}
      <div className="section-title">
        <h2>{bookmarks ? 'Chương đã lưu' : 'Lộ trình học'}</h2>
        <div className="toolbar">
          {!bookmarks && (
            <div className="filter">
              <SlidersHorizontal size={17} />
              <span>{filters[filter]}</span>
              <ChevronDown size={15} />
              <select
                aria-label="Lọc chương theo tiến độ"
                value={filter}
                onChange={(e) => setFilter(Number(e.target.value))}
              >
                {filters.map((f, i) => (
                  <option key={f} value={i}>
                    {f}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div className="toggle">
            {[LayoutGrid, List].map((Icon, i) => (
              <button
                key={i}
                className={'icon ' + (Number(progress.list) === i ? 'picked' : '')}
                title={i ? 'Dạng danh sách' : 'Dạng lưới'}
                aria-pressed={Number(progress.list) === i}
                onClick={() => update({ list: !!i })}
              >
                <Icon />
              </button>
            ))}
          </div>
        </div>
      </div>
      {!shown.length && (
        <Empty
          icon={<Bookmark />}
          title={bookmarks ? 'Bạn chưa lưu chương nào' : 'Chưa có chương phù hợp'}
        >
          {bookmarks ? (
            <a className="text" href="#tong-quan">
              Chọn biểu tượng đánh dấu trên một chương để lưu <ArrowRight />
            </a>
          ) : (
            <button className="text" onClick={() => setFilter(0)}>
              Xem tất cả chương
            </button>
          )}
        </Empty>
      )}
      {filter === 4 && !bookmarks ? (
        <UnitCards store={store} />
      ) : (
        <div className={'cards' + (progress.list ? ' list' : '')}>
          {shown.map(({ chapter, i, pc, count, range }) => (
            <div className="course-card" key={i} style={styleFor(i)}>
              <a href={pathFor(i)}>
                <div className="card-image">
                  <div className="art" />
                  <span className="tag">{chapterLabel(i)}</span>
                </div>
                <div className="card-text">
                  <h3>{chapter.title}</h3>
                  <p>{chapter.subtitle}</p>
                  <div className="stats">
                    <span>
                      <BookOpenText />
                      {range}
                    </span>
                    <span>
                      <FilePenLine />
                      {count} bài tập
                    </span>
                  </div>
                  <div className="card-pc">
                    <progress max="100" value={pc} />
                    {pc}%
                  </div>
                </div>
              </a>
              <Save index={i} store={store} />
            </div>
          ))}
        </div>
      )}
    </>
  )
}

function Empty({
  icon,
  title,
  children,
}: {
  icon: ReactNode
  title: string
  children?: ReactNode
}) {
  return (
    <div className="panel empty">
      {icon}
      <h3>{title}</h3>
      {children}
    </div>
  )
}

function LessonList({
  members,
  store,
  mode,
}: {
  members: CourseLesson[]
  store: Store
  mode: string
}) {
  const { progress } = store
  const { closed } = useSchool()
  return (
    <div className="lesson-list panel">
      {members.map((l) => {
        const done = progress.done.includes(l.id)
        const meter = lessonMeter(l, progress)
        const locked = closed.includes(l.id)
        return (
          <a
            key={l.id}
            aria-disabled={locked}
            href={
              locked
                ? undefined
                : mode === 'luyen-tap'
                  ? '#tap/' + l.id
                  : mode === 'ghi-chu'
                    ? '#hoc/' + l.id + '/ghi-chu'
                    : resumeLink(l, progress)
            }
          >
            <div className={'number' + (done ? ' done' : '')}>
              {locked ? <LockKeyhole /> : done ? <Check /> : null}
              {l.lessonLabel}
            </div>
            <div>
              <small>
                {locked
                  ? 'Đang đóng'
                  : (l.essayGuides ? 'Task 2 · ' : '') +
                    l.chapter.title +
                    ' · ' +
                    meter.done +
                    '/' +
                    meter.total +
                    ' bước'}
              </small>
              <h3>{l.title}</h3>
              {!locked && (
                <progress value={meter.done} max={meter.total} aria-label={l.numberedTitle} />
              )}
              {mode === 'ghi-chu' && <p>{progress.notes[l.id]}</p>}
            </div>
            <ChevronRight />
          </a>
        )
      })}
    </div>
  )
}

function Library({
  route,
  chapterIndex,
  store,
}: {
  route: string
  chapterIndex: number
  store: Store
}) {
  const [selected, setSelected] = useState(-1)
  const { progress } = store
  const chapter = chapters[chapterIndex]
  const { closed } = useSchool()
  const members = lessons.filter((l) => {
    if (chapter) return l.chapterIndex === chapterIndex
    if (route === 'ghi-chu') return !!progress.notes[l.id]?.trim()
    return selected === -1 || l.chapterIndex === selected
  })
  const available = members.filter((l) => !closed.includes(l.id))
  const items = available.filter((l) => !progress.done.includes(l.id))
  const submitted = Object.values(progress.answers).filter((v) => v.submitted).length
  const home = homeSets({ closed: [] }).map(({ h }) => statsFor(h, progress))
  const homeSubmitted = home.reduce((sum, h) => sum + h.done, 0)
  const homeTotal = home.reduce((sum, h) => sum + h.total, 0)
  return (
    <>
      <a
        className="text"
        href={chapter ? (isEssayChapter(chapterIndex) ? '#task-2' : '#task-1') : '#tong-quan'}
      >
        <ArrowLeft />{' '}
        {chapter
          ? isEssayChapter(chapterIndex)
            ? 'Writing Task 2'
            : 'Writing Task 1'
          : 'Tổng quan'}
      </a>
      {chapter ? (
        <div style={styleFor(chapterIndex)} className="chapter-heading">
          <div>
            <strong>{chapterLabel(chapterIndex)}</strong>
            <h1>{chapter.title}</h1>
            <p>{chapter.subtitle}</p>
            {available.length > 0 ? (
              <a className="primary" href={resumeLink(items[0] || available[0], progress)}>
                {items.length === 0
                  ? 'Ôn lại chương'
                  : items.length === members.length
                    ? 'Bắt đầu chương'
                    : 'Tiếp tục học'}
                <ArrowRight />
              </a>
            ) : (
              <span className="lock-label">
                <LockKeyhole />
                Đang đóng
              </span>
            )}
          </div>
          <div className="art" />
          <Save index={chapterIndex} store={store} />
        </div>
      ) : (
        <h1 className="page-name">
          {route === 'ghi-chu'
            ? 'Ghi chú của tôi'
            : route === 'tien-do'
              ? 'Tiến độ của tôi'
              : 'Luyện tập'}
        </h1>
      )}
      {route === 'tien-do' && (
        <div className="metrics">
          <div>
            <Trophy />
            <b>
              {progress.done.length}/{lessons.length}
            </b>{' '}
            bài đã học
          </div>
          <div>
            <Target />
            <b>
              {submitted - homeSubmitted}/{taskCount - homeTotal}
            </b>{' '}
            câu trên lớp
            <a className="text progress-hw" href="#homework">
              Homework · {homeSubmitted}/{homeTotal} câu
            </a>
          </div>
          <div>
            <Flame />
            <b>{streak(progress.dates)}</b> ngày liên tiếp
          </div>
        </div>
      )}
      <div className="section-title">
        <h2>{chapter ? 'Bài học trong chương' : members.length + ' bài học'}</h2>
        {!chapter && route !== 'ghi-chu' && (
          <div className="filter">
            <SlidersHorizontal size={16} />
            {chapters[selected]?.title ?? 'Tất cả chương'}
            <ChevronDown size={16} />
            <select
              value={selected}
              aria-label="Chọn chương"
              onChange={(e) => setSelected(Number(e.target.value))}
            >
              <option value={-1}>Tất cả chương</option>
              {chapters.map((c, i) => (
                <option key={i} value={i}>
                  {isEssayChapter(i) ? 'Task 2 · ' : ''}
                  {c.title}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
      {members.length ? (
        <LessonList members={members} mode={route} store={store} />
      ) : (
        <Empty icon={<NotebookPen />} title="Chưa có ghi chú">
          <a className="text" href="#tong-quan">
            Mở bài học để ghi chú <ArrowRight />
          </a>
        </Empty>
      )}
    </>
  )
}

function Modal({ close, children }: { close: () => void; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    dialog.current?.showModal()
  }, [])
  return (
    <dialog
      ref={dialog}
      onCancel={close}
      onClick={(e) => {
        if (e.target === dialog.current) close()
      }}
    >
      <div className="modal">
        <button onClick={close} className="icon dismiss" title="Đóng">
          <X />
        </button>
        {children}
      </div>
    </dialog>
  )
}

function SearchBox({ close }: { close: () => void }) {
  const [query, setQuery] = useState('')
  const { closed } = useSchool()
  const number = /^lesson\s*(\d{1,2})$/i.exec(query.trim())
  const term = normalize(query.trim())
  const grammarResults = term ? matching(term) : []
  const results = lessons.flatMap<{ l: CourseLesson; topic?: { title: string }; href: string }>(
    (l) => {
      if (closed.includes(l.id)) return []
      const homeTabs = homeworkTabs(l.id)
      const homeQuery = term.startsWith('homework') || term.startsWith('bai tap ve nha')
      if (homeQuery) {
        const query = term.replace(/^(?:homework|bai tap ve nha)\s*/, '')
        for (const tab of homeTabs) {
          const block = paths[l.id][tab]
          const question = indices(block.range!).find((i) =>
            normalize([l.numberedTitle, block.title, l.tasks[i].prompt].join(' ')).includes(query),
          )
          if (question !== undefined)
            return [{ l, topic: { title: block.title }, href: homeworkLink(l.id, question) }]
        }
        return []
      }
      const matches = number
        ? l.lessonNumber === Number(number[1])
        : normalize(
            [
              l.essayGuides ? 'writing task 2' : 'writing task 1',
              l.lessonLabel,
              l.chapter.title,
              l.chapter.subtitle,
              l.title,
              searchText(l),
              ...l.steps,
              l.example,
              l.tip,
              ...l.tasks.map((t) => t.prompt),
            ].join(' '),
          ).includes(term)
      if (!matches) return []
      if (
        term &&
        !number &&
        l.grammar &&
        normalize(grammarText(l.grammar)).includes(term) &&
        (!normalize(l.title).includes(term) || term === 'ngu phap')
      ) {
        const tab = paths[l.id].findIndex((b) => b.grammarBefore !== undefined)
        return [{ l, topic: { title: 'Ngữ pháp · ' + l.grammar.title }, href: tabLink(l.id, tab) }]
      }
      const topic =
        term && !number && !normalize(l.title).includes(term)
          ? l.topics.find((t) => normalize(t.title).includes(term))
          : undefined
      return [{ l, topic, href: topic ? tabLink(l.id, topic.tab) : '#hoc/' + l.id }]
    },
  )
  return (
    <Modal close={close}>
      <label className="search-input">
        <Search />
        <input
          placeholder="Tìm Lesson, dạng bài…"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (results.length || grammarResults.length)) {
              location.hash = grammarResults.length
                ? grammarUrl(grammarResults[0].id)
                : results[0].href
              close()
            }
          }}
        />
      </label>
      <div className="results">
        {!grammarResults.length && results.length === 0 && <p>Chưa tìm thấy bài học phù hợp.</p>}
        {grammarResults.map((l) => (
          <a key={'grammar-' + l.id} href={grammarUrl(l.id)} onClick={close}>
            <small>
              Grammar for IELTS · {grammarLabel(l.id)} · {l.topic}
            </small>
            {l.title}
          </a>
        ))}
        {results.map(({ l, topic, href }) => (
          <a key={l.id} onClick={close} href={href}>
            <small>
              {l.essayGuides ? 'Task 2 · ' : ''}
              {l.lessonLabel} · {topic ? l.title : l.chapter.title}
            </small>
            {topic?.title ?? l.title}
          </a>
        ))}
      </div>
    </Modal>
  )
}

function App() {
  const [access, enter] = useState(loadAccess)
  return (
    <Workspace key={access ? profileId(access.account) : 'guest'} access={access} enter={enter} />
  )
}

function Workspace({
  access,
  enter,
}: {
  access: ReturnType<typeof loadAccess>
  enter: (a?: ReturnType<typeof loadAccess>) => void
}) {
  const store = useProgress(access ? profileId(access.account) : undefined)
  const { progress, update } = store
  useDeadline(store)
  const [path, setPath] = useState(() => canonicalLink(location.hash))
  const enrollment = useEnrollment(access, enter, progress, path)
  const school = useSchool()
  const reviews = useMemo(
    () => findReviews(progress.answers).filter((r) => !school.closed.includes(r.lesson.id)),
    [progress.answers, school],
  )
  const [route = 'tong-quan', id, option, flag, assignmentId] = path
    .slice(1)
    .split('/')
    .filter(Boolean)
  const [modal, setModal] = useState('')
  const [compact, setCompact] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const lesson = ['hoc', 'tap'].includes(route) ? lessons.find((l) => l.id === id) : undefined
  const step = lesson ? currentStep(lesson, route, option, progress) : undefined
  const homework =
    route === 'homework' && id && option && (flag === undefined || (flag === 'hw' && assignmentId))
      ? resolveHomework(school, id, Number(option) - 1, flag === 'hw' ? assignmentId : undefined)
      : undefined
  const mode = usePresentation(
    (!!lesson && !school.closed.includes(lesson.id)) || (route === 'grammar' && validGrammarId(id)),
  )
  const unit = route === 'bai' ? units[Number(id) - 1] : undefined
  const chapterIndex = unit
    ? unit.chapters[0] - 1
    : route === 'chuong'
      ? chapterIndexFor(id)
      : (lesson?.chapterIndex ?? -1)
  const bank =
    route === 'ky-nang' || route === 'homework'
      ? skillBank.find((s) => s.id === id && s.activities.length)
      : undefined
  const title =
    bank?.title ||
    unit?.name ||
    links.find(([key]) => route === key)?.[1] ||
    (route === 'buoi-hoc'
      ? 'Lớp học'
      : route === 'admin'
        ? 'Quản trị'
        : route === 'tien-do'
          ? 'Tiến độ học'
          : chapters[chapterIndex]?.title) ||
    'Tổng quan'
  const initials = progress.name
    .split(/\s+/)
    .slice(-2)
    .map((s) => s[0])
    .join('')
    .toUpperCase()
  const days = streak(progress.dates)
  useEffect(() => {
    const onRoute = () => {
      setPath(canonicalLink(location.hash))
      setDrawer(false)
      setModal('')
      window.scrollTo(0, 0)
    }
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setModal('search')
      }
      if (e.key === 'Escape') setDrawer(false)
    }
    window.addEventListener('hashchange', onRoute)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('hashchange', onRoute)
      window.removeEventListener('keydown', onKey)
    }
  }, [])
  useEffect(() => {
    if (location.hash !== path && canonicalLink(location.hash) === path)
      history.replaceState(null, '', path)
    document.title =
      (lesson?.numberedTitle || (route === 'thi' ? 'Luyện thi Writing' : title)) +
      ' | IELTS with HCT'
    if (route === 'task-2' && id) document.getElementById('module-' + id)?.scrollIntoView()
  }, [path])
  if (route === 'thi' && progress.exams?.active) return <ExamRoom store={store} desk />
  const close = () => setModal('')
  return (
    <div
      className={
        'layout' +
        (mode.presenting ? ' presenting' : '') +
        (compact ? ' compact' : '') +
        (drawer ? ' drawer-open' : '')
      }
    >
      {drawer && (
        <button className="scrim" aria-label="Đóng menu" onClick={() => setDrawer(false)} />
      )}
      <Sidebar
        reviewCount={reviews.length}
        route={route}
        current={chapterIndex}
        store={store}
        close={() => setDrawer(false)}
      />
      <div className="workspace">
        <header>
          <div className="header-left">
            <button
              className="icon desktop"
              title="Thu gọn hoặc mở rộng menu"
              onClick={() => setCompact(!compact)}
            >
              <PanelLeft />
            </button>
            <button className="icon mobile" title="Mở menu" onClick={() => setDrawer(true)}>
              <Menu />
            </button>
            <span className="divider" />
            <strong>{title}</strong>
          </div>
          <div className="header-right">
            {enrollment.account && (
              <a
                href="#buoi-hoc"
                className={'cloud-state ' + (enrollment.failure ? 'lost' : '')}
                aria-label="Trạng thái đồng bộ"
                title={enrollment.failure || 'Tiến độ lớp học'}
              >
                {enrollment.failure ? <CloudOff /> : <CircleCheck />}
                {enrollment.failure
                  ? 'Thử lại'
                  : enrollment.busy || enrollment.pending
                    ? 'Đang lưu'
                    : 'Lớp học'}
              </a>
            )}
            <button className="search" onClick={() => setModal('search')} aria-label="Tìm kiếm">
              <Search />
              <span>Tìm Lesson, dạng bài…</span>
              <kbd>⌘ K</kbd>
            </button>
            <a className="streak" href="#tien-do" title="Chuỗi ngày nộp bài liên tiếp">
              <Flame fill="#ffae32" color="#f4921d" />
              {days} ngày
            </a>
            <span className="divider" />
            <button className="profile" title="Hồ sơ học tập" onClick={() => setModal('profile')}>
              <span>{initials}</span>
              <ChevronDown size={16} />
            </button>
          </div>
        </header>
        <main>
          {store.failed && (
            <p role="alert">
              Bộ nhớ trình duyệt đã đầy hoặc bị khóa. Tiến độ mới chỉ có trong phiên này.
            </p>
          )}
          {route === 'grammar' ? (
            <Suspense fallback={<p>Đang mở Grammar for IELTS…</p>}>
              <GrammarCourse
                id={id}
                stage={option}
                applied={flag === 'van-dung'}
                store={store}
                mode={mode}
              />
            </Suspense>
          ) : bank ? (
            <Suspense fallback={<p>Đang mở…</p>}>
              <SkillRoom bank={bank} id={option} store={store} atHome={route === 'homework'} />
            </Suspense>
          ) : route === 'task-2' ? (
            <EssayHome
              store={store}
              renderLessons={(members) => <LessonList store={store} members={members} mode="hoc" />}
              save={(index) => <Save index={index} store={store} />}
            />
          ) : route === 'luyen-thi' || route === 'thi' ? (
            <ExamRoom store={store} key={id} id={id} desk={false} />
          ) : route === 'admin' ? (
            <Suspense fallback={<p>Đang mở…</p>}>
              <Admin section={id} />
            </Suspense>
          ) : route === 'buoi-hoc' ? (
            <SessionPlan id={id} store={store} enrollment={enrollment} />
          ) : route === 'homework' ? (
            homework ? (
              <HomeworkRoom
                key={path}
                assignment={homework}
                teacher={flag === 'hw'}
                store={store}
                question={Number(option) - 1}
              />
            ) : id ? (
              <div className="panel empty locked-panel">
                <h2>Homework không khả dụng</h2>
                <p>Bài đã đóng hoặc liên kết không còn hiệu lực.</p>
                <a className="primary" href="#homework">
                  Về Homework
                </a>
              </div>
            ) : (
              <Homework store={store} />
            )
          ) : unit ? (
            <UnitOverview index={Number(id) - 1} store={store} />
          ) : lesson && (school.closed.includes(lesson.id) || flag === 'hw') ? (
            <ClosedLesson />
          ) : lesson ? (
            <Study
              key={[id, step?.tab, flag, assignmentId, option === 'ghi-chu'].join('/')}
              lesson={lesson}
              store={store}
              route={route}
              option={option}
              meeting={
                flag === 'buoi'
                  ? planOf(school).find(
                      (m) => m.id === assignmentId && m.lessons.includes(lesson.id),
                    )
                  : undefined
              }
              mode={mode}
            />
          ) : route === 'on-lai' ? (
            <ReviewList items={reviews} store={store} />
          ) : ['ghi-chu', 'luyen-tap', 'tien-do'].includes(route) || chapters[chapterIndex] ? (
            <Library key={path} route={route} chapterIndex={chapterIndex} store={store} />
          ) : route !== 'da-luu' && route !== 'task-1' ? (
            <>
              <Academy store={store} />
              <LearningSummary store={store} />
            </>
          ) : (
            <Overview key={path} store={store} bookmarks={route === 'da-luu'} />
          )}
        </main>
      </div>
      {modal === 'search' && <SearchBox close={close} />}
      {modal === 'profile' && (
        <Modal close={close}>
          <h2>Hồ sơ học tập</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              const name = String(new FormData(e.currentTarget).get('name')).trim()
              if (name) {
                update({ name })
                close()
              }
            }}
          >
            <label>
              Tên hiển thị
              <input
                name="name"
                defaultValue={progress.name}
                maxLength={40}
                required
                pattern=".*\S.*"
              />
            </label>
            <small>
              {enrollment.account
                ? 'Các mục đã học và câu đã nộp được đồng bộ với lớp. Bài viết và ghi chú vẫn ở máy này.'
                : 'Tiến độ, ghi chú và bài làm được lưu trong trình duyệt này.'}
            </small>
            <a className="text" onClick={close} href="#buoi-hoc">
              <Users />
              {enrollment.account ? 'Lớp học của tôi' : 'Kết nối lớp'}
            </a>
            <div className="between-row">
              <a className="text" onClick={close} href="#tien-do">
                <CircleCheck /> Xem tiến độ
              </a>
              <button className="primary">Lưu</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  )
}

createRoot(document.getElementById('root')!).render(
  <School>
    <App />
  </School>,
)
