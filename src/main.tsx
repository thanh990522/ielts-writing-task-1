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
  CalendarDays,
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
  ChartNoAxesColumn,
  ChartPie,
  ChartLine,
  Table2,
  Layers3,
  Workflow,
  Map,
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
import { bookLength, chapters, lessons, taskCount, twoDigits, type CourseLesson } from './course'
import { useProgress, streak, type Store } from './progress'
import Study, { ClosedLesson } from './Study'
import ReviewList from './ReviewList'
import { findReviews } from './attempts'
import { School, useSchool } from './school'
import { assigned, statsFor, formatDue, assignmentLink } from './classroom'
import { nextLessonIn, resumeLink, progressOf, lessonMeter, currentStep } from './path'
import { useEnrollment, loadAccess, profileId } from './Enrollment'
import { SessionPlan } from './Meetings'
import { planOf } from './schedule'
import { Homework } from './Homework'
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
import { usePresentation } from './Presentation'
import { units, bookUnit } from './book/blocks'
import { searchText } from './book/program'

const bookLessons = lessons.filter((l) => l.pages)
const bookQuestions = bookLessons.reduce((sum, l) => sum + l.tasks.length, 0)
const titles = ['Mở bài', 'Đoạn khái quát', 'Biểu đồ động', 'Biểu đồ tĩnh']
const unitStyle = (index: number) => styleFor([0, 2, 3, 4][index])

const Admin = lazy(() => import('./Admin'))
const links = [
  ['tong-quan', 'Tổng quan', LayoutDashboard],
  ['buoi-hoc', 'Lịch học', CalendarDays],
  ['luyen-tap', 'Luyện tập', PencilLine],
  ['homework', 'Homework', ClipboardList],
  ['on-lai', 'Câu cần ôn', ListRestart],
  ['da-luu', 'Đã lưu', Bookmark],
  ['ghi-chu', 'Ghi chú', NotebookPen],
] as const
const kinds = [ChartLine, ChartNoAxesColumn, ChartPie, Table2, Layers3, Workflow, Map]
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
const filters = ['Tất cả chương', 'Chưa học', 'Đang học', 'Đã hoàn thành', 'Khóa chính', 'Bổ trợ']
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
const pathFor = (index: number) => '#chuong/' + (index + 1)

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
  const count = progress.done.length
  const percent = progressOf(lessons, progress)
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
            <a href={'#' + slug} key={slug} className={route === slug ? 'active' : ''}>
              <Icon />
              {title}
              {slug === 'homework' && pending > 0 && <small className="review-badge">{pending}</small>}
              {slug === 'on-lai' && reviewCount > 0 && (
                <small className="review-badge">{reviewCount}</small>
              )}
              {slug === 'da-luu' && progress.saved.length > 0 && <small>{progress.saved.length}</small>}
            </a>
          ))}
        </div>
        <div className="side-links formats">
          <h4>CHUYÊN ĐỀ</h4>
          {units.map((u, i) => (
            <a
              href={'#bai/' + (i + 1)}
              key={u.start}
              className={bookUnit(current) === i ? 'active' : ''}
            >
              <span className="unit-number">{twoDigits(i + 1)}</span>
              {titles[i]}
            </a>
          ))}
        </div>
        <details className="formats-more" open={current >= bookLength}>
          <summary>
            DẠNG BÀI BỔ TRỢ <ChevronDown size={15} />
          </summary>
          <div className="side-links formats">
            {kinds.map((Icon, i) => (
              <a
                href={pathFor(i + 1 + bookLength)}
                key={i}
                className={current === i + 1 + bookLength ? 'active' : ''}
              >
                <Icon color={theme[i + 1][0]} />
                {chapters[i + 1 + bookLength].title}
              </a>
            ))}
          </div>
        </details>
        <div className="side-links resources">
          <a href="#admin" className={route === 'admin' ? 'active' : ''}>
            <ShieldCheck />
            Quản trị
          </a>
        </div>
      </nav>
      <a href="#tien-do" className="progress-box">
        <div className="between-row">
          <span>
            <Trophy size={18} /> Toàn khóa
          </span>
          <b>{percent}%</b>
        </div>
        <progress value={percent} max="100" />
        <small>
          {count}/{lessons.length} bài đã hoàn thành
        </small>
      </a>
    </aside>
  )
}

function Hero({ store }: { store: Store }) {
  const { progress } = store
  const { closed } = useSchool()
  const available = lessons.filter((l) => !closed.includes(l.id))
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
            {bookLessons.length} bài học
          </span>
          <span>
            <PencilLine />
            {bookQuestions} câu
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

function Save({ index, store }: { index: number; store: Store }) {
  const {
    progress: { saved },
    update,
  } = store
  const active = saved.includes(index)
  return (
    <button
      className={'save icon' + (active ? ' saved' : '')}
      aria-pressed={active}
      title={active ? 'Bỏ lưu chương' : 'Lưu chương'}
      onClick={() => update({ saved: active ? saved.filter((n) => n !== index) : [...saved, index] })}
    >
      <Bookmark fill={active ? 'currentColor' : 'none'} />
    </button>
  )
}

function UnitOverview({ store, index }: { store: Store; index: number }) {
  const unit = units[index]
  const members = bookLessons.filter((l) => bookUnit(l.chapterIndex) === index)
  const { closed } = useSchool()
  const available = members.filter((l) => !closed.includes(l.id))
  const current = nextLessonIn(available, store.progress)
  return (
    <>
      <a className="text" href="#tong-quan">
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
            {members.length} bài học · {members.reduce((s, l) => s + l.tasks.length, 0)} câu luyện tập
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
        const members = bookLessons.filter((l) => bookUnit(l.chapterIndex) === i)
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
                    {members.length} bài học
                  </span>
                  <span>
                    <PencilLine />
                    {members.reduce((sum, l) => sum + l.tasks.length, 0)} câu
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
  const pc = progressOf(bookLessons, progress)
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
          <small>Khóa chính</small>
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
              {progress.cursor?.[current.id] ? 'Đang học' : 'Kế tiếp'} · {current.chapter.title}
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
        (l) => l.id === progress.last || l.tasks.some((_, n) => progress.answers[l.id + '-' + n]),
      )
      const status = pc === 100 ? 3 : pc || started ? 2 : 1
      return { chapter, i, pc, status, count: members.reduce((total, l) => total + l.tasks.length, 0) }
    })
    .filter(({ i, status }) =>
      bookmarks
        ? progress.saved.includes(i)
        : filter === 4
          ? i < bookLength
          : filter === 5
            ? i >= bookLength
            : filter === 0 || status === filter,
    )
  return (
    <>
      {!bookmarks && (
        <>
          <Hero store={store} />
          <LearningSummary store={store} />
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
          {shown.map(({ chapter, i, pc, count }) => (
            <div className="course-card" key={i} style={styleFor(i)}>
              <a href={pathFor(i)}>
                <div className="card-image">
                  <div className="art" />
                  <span className="tag">
                    {i < bookLength ? 'Chương' : 'Bổ trợ'} {twoDigits((i % bookLength) + 1)}
                  </span>
                </div>
                <div className="card-text">
                  <h3>{chapter.title}</h3>
                  <p>{chapter.subtitle}</p>
                  <div className="stats">
                    <span>
                      <BookOpenText />
                      {chapter.lessons.length} bài học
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
      {!bookmarks && (
        <button
          className="secondary bonus-link"
          onClick={() => {
            setFilter(filter === 4 ? 5 : 4)
            document.querySelector('.section-title')?.scrollIntoView()
          }}
        >
          {filter === 4 ? 'Xem 9 chương bổ trợ' : 'Quay về khóa chính'}
          <ArrowRight />
        </button>
      )}
    </>
  )
}

function Empty({ icon, title, children }: { icon: ReactNode; title: string; children?: ReactNode }) {
  return (
    <div className="panel empty">
      {icon}
      <h3>{title}</h3>
      {children}
    </div>
  )
}

function LessonList({ members, store, mode }: { members: CourseLesson[]; store: Store; mode: string }) {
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
              {locked ? <LockKeyhole /> : done ? <Check /> : twoDigits(l.index + 1)}
            </div>
            <div>
              <small>
                {locked
                  ? 'Đang đóng'
                  : l.chapter.title + ' · ' + meter.done + '/' + meter.total + ' bước'}
              </small>
              <h3>{l.title}</h3>
              {!locked && <progress value={meter.done} max={meter.total} aria-label={l.title} />}
              {mode === 'ghi-chu' && <p>{progress.notes[l.id]}</p>}
            </div>
            <ChevronRight />
          </a>
        )
      })}
    </div>
  )
}

function Library({ route, chapterIndex, store }: { route: string; chapterIndex: number; store: Store }) {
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
  return (
    <>
      <a className="text" href="#tong-quan">
        <ArrowLeft /> Tổng quan
      </a>
      {chapter ? (
        <div style={styleFor(chapterIndex)} className="chapter-heading">
          <div>
            <strong>
              {chapterIndex < bookLength ? 'Chương' : 'Bổ trợ'}{' '}
              {twoDigits((chapterIndex % bookLength) + 1)}
            </strong>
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
              {submitted}/{taskCount}
            </b>{' '}
            bài tập đã nộp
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
                  {i >= bookLength ? 'Bổ trợ · ' : ''}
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
  const results = lessons.filter(
    (l) =>
      !closed.includes(l.id) &&
      normalize(
        [
          l.chapter.title,
          l.chapter.subtitle,
          l.title,
          searchText(l),
          ...l.steps,
          l.example,
          l.tip,
          ...l.tasks.map((t) => t.prompt),
        ].join(' '),
      ).includes(normalize(query.trim())),
  )
  return (
    <Modal close={close}>
      <label className="search-input">
        <Search />
        <input
          placeholder="Tìm bài học, dạng bài…"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && results.length) {
              location.hash = 'hoc/' + results[0].id
              close()
            }
          }}
        />
      </label>
      <div className="results">
        {results.length === 0 && <p>Chưa tìm thấy bài học phù hợp.</p>}
        {results.map((l) => (
          <a key={l.id} onClick={close} href={'#hoc/' + l.id}>
            <small>{l.chapter.title}</small>
            {l.title}
          </a>
        ))}
      </div>
    </Modal>
  )
}

function App() {
  const [access, enter] = useState(loadAccess)
  return <Workspace key={access ? profileId(access.account) : 'guest'} access={access} enter={enter} />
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
  const [path, setPath] = useState(location.hash)
  const enrollment = useEnrollment(access, enter, progress, path)
  const school = useSchool()
  const reviews = useMemo(
    () => findReviews(progress.answers).filter((r) => !school.closed.includes(r.lesson.id)),
    [progress.answers, school],
  )
  const [route = 'tong-quan', id, option, flag, assignmentId] = path.slice(1).split('/').filter(Boolean)
  const [modal, setModal] = useState('')
  const [compact, setCompact] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const lesson = ['hoc', 'tap'].includes(route) ? lessons.find((l) => l.id === id) : undefined
  const step = lesson ? currentStep(lesson, route, option, progress) : undefined
  const homework =
    flag === 'hw' && lesson
      ? assigned(school).find((h) => h.id === assignmentId && h.lesson === id && h.tab === step?.tab)
      : undefined
  const mode = usePresentation(
    !!lesson && !school.closed.includes(lesson.id) && (flag !== 'hw' || !!homework),
  )
  const unit = route === 'bai' ? units[Number(id) - 1] : undefined
  const chapterIndex = unit
    ? unit.chapters[0] - 1
    : route === 'chuong'
      ? Number(id) - 1
      : (lesson?.chapterIndex ?? -1)
  const title =
    unit?.name ||
    links.find(([key]) => route === key)?.[1] ||
    (route === 'admin'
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
      setPath(location.hash)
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
    document.title = (lesson?.title || title) + ' · Writing Task 1 | IELTS with HCT'
  }, [path])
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
      {drawer && <button className="scrim" aria-label="Đóng menu" onClick={() => setDrawer(false)} />}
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
              <span>Tìm bài học, dạng bài...</span>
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
          {route === 'admin' ? (
            <Suspense fallback={<p>Đang mở…</p>}>
              <Admin section={id} />
            </Suspense>
          ) : route === 'buoi-hoc' ? (
            <SessionPlan id={id} store={store} enrollment={enrollment} />
          ) : route === 'homework' ? (
            <Homework store={store} />
          ) : unit ? (
            <UnitOverview index={Number(id) - 1} store={store} />
          ) : lesson && (school.closed.includes(lesson.id) || (flag === 'hw' && !homework)) ? (
            <ClosedLesson />
          ) : lesson ? (
            <Study
              key={[id, step?.tab, option === 'ghi-chu', homework?.id].join('/')}
              lesson={lesson}
              store={store}
              route={route}
              option={option}
              assignment={homework}
              meeting={
                flag === 'buoi'
                  ? planOf(school).find((m) => m.id === assignmentId && m.lessons.includes(lesson.id))
                  : undefined
              }
              mode={mode}
            />
          ) : route === 'on-lai' ? (
            <ReviewList items={reviews} store={store} />
          ) : ['ghi-chu', 'luyen-tap', 'tien-do'].includes(route) || chapters[chapterIndex] ? (
            <Library key={path} route={route} chapterIndex={chapterIndex} store={store} />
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
              <input name="name" defaultValue={progress.name} maxLength={40} required pattern=".*\S.*" />
            </label>
            <small>
              {enrollment.account
                ? 'Các mục đã học và câu đã nộp được đồng bộ với lớp. Bài viết và ghi chú vẫn ở máy này.'
                : 'Tiến độ, ghi chú và bài làm được lưu trong trình duyệt này.'}
            </small>
            <a className="text" onClick={close} href="#buoi-hoc">
              <CalendarDays />
              Lịch học và kết nối lớp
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
