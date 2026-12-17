import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChartNoAxesCombined,
  ChevronRight,
  Clock3,
  Feather,
  GraduationCap,
  Headphones,
  LibraryBig,
  Mic,
  NotebookPen,
  Presentation,
  Timer,
} from 'lucide-react'
import { useSchool } from './school'
import { classQuestionCount, nextLessonIn, resumeLink, progressOf } from './path'
import { skillBank, activityLink } from './skillBank'
import {
  writingCourses as courses,
  essayLessons,
  chapterLink,
  twoDigits,
  type CourseLesson,
} from './catalog'
import { essayUnits } from './essay/units'
import type { Store } from './progress'
import { Countdown } from './ExamRoom'

import { course as grammarCourse, label } from './grammarCourse'
const icons = { reading: LibraryBig, speaking: Mic, listening: Headphones }
export function Academy({ store }: { store: Store }) {
  const { progress: p } = store
  const { closed } = useSchool()
  const grammar = grammarCourse(p.grammar)
  const active = p.exams?.active
  const current = courses
    .flatMap((c) => c.lessons)
    .find((l) => l.id === p.last && !closed.includes(l.id) && !p.done.includes(l.id))
  return (
    <div className="academy">
      <section className="hero welcome">
        <div className="hero-copy">
          <div className="eyebrow">
            <GraduationCap size={21} /> IELTS ACADEMIC
          </div>
          <h1>
            Học và luyện thi <span>IELTS</span>
          </h1>
          <p>Học theo từng bài trên lớp và luyện viết có bấm giờ.</p>
          <div className="welcome-actions">
            <a className="start" href={current ? resumeLink(current, p) : '#task-2'}>
              {current ? 'Tiếp tục học' : 'Học Writing Task 2'}
              <ArrowRight size={18} />
            </a>
            <a className="secondary" href={active ? '#thi' : '#luyen-thi'}>
              <Timer />
              {active ? 'Tiếp tục thi' : 'Luyện thi'}
            </a>
          </div>
        </div>
        <div className="rings" />
        <img className="hero-art" alt="" src="./course.webp" />
      </section>
      {active && (
        <a className="live-exam" href="#thi">
          Tiếp tục bài thi Writing <Countdown attempt={active} />
          <ArrowRight />
        </a>
      )}
      <div className="section-title">
        <h2>Khóa học của bạn</h2>
        <a href="#tien-do" className="text">
          Tiến độ <ChevronRight />
        </a>
      </div>
      <div className="course-grid">
        {courses.map((c) => {
          const pc = progressOf(c.lessons, p)
          const Icon = c.id === 'task-1' ? ChartNoAxesCombined : Feather
          const first = nextLessonIn(
            c.lessons.filter((l) => !closed.includes(l.id)),
            p,
          )
          return (
            <article key={c.id} className={'catalog-card ' + c.id}>
              <a href={'#' + c.id}>
                <div className="catalog-emblem">
                  <Icon size={29} />
                </div>
                <div>
                  <h2>{c.name}</h2>
                  <p>{c.summary}</p>
                </div>
                <ArrowUpRight size={21} />
              </a>
              <div className="between-row">
                <span>
                  {c.lessons.length} bài học ·{' '}
                  {c.lessons.reduce((n, l) => n + classQuestionCount(l), 0)} bài tập
                </span>
                <b>{pc}%</b>
              </div>
              <progress value={pc} max={100} aria-label={c.name} />
              <div className="between-row course-actions">
                <a className="text" href={'#' + c.id}>
                  <BookOpen />
                  Lộ trình học
                </a>
                {first && (
                  <a className="text" href={resumeLink(first, p)} title={first.title}>
                    {p.cursor?.[first.id] ? 'Tiếp tục' : first.lessonLabel}
                    <ArrowRight />
                  </a>
                )}
              </div>
            </article>
          )
        })}
        <article className="catalog-card grammar-entry">
          <a href="#grammar">
            <div className="catalog-emblem">
              <BookOpen size={29} />
            </div>
            <div>
              <h2>Grammar for IELTS</h2>
              <p>
                Ngữ pháp theo 20 chủ đề của Collins · Lý thuyết, thực hành và luyện thi 4 kỹ năng
              </p>
            </div>
            <ArrowUpRight size={21} />
          </a>
          <div className="between-row">
            <span>
              {grammar.complete}/{grammar.list.length} lesson đã hoàn thành
            </span>
            <b>{grammar.pc}%</b>
          </div>
          <progress value={grammar.pc} max={100} aria-label="Grammar for IELTS" />
          <div className="between-row course-actions">
            <a className="text" href="#grammar">
              <BookOpen /> Lộ trình học
            </a>
            {grammar.active && (
              <a className="text" href={grammar.active.href}>
                Tiếp tục {label(grammar.active.id)}
                <ArrowRight />
              </a>
            )}
          </div>
        </article>
      </div>
      <div className="section-title">
        <h2>Các kỹ năng khác</h2>
      </div>
      <div className="next-skills">
        {skillBank.map((s) => {
          const Icon = icons[s.id]
          return s.activities.length ? (
            <a key={s.id} href={activityLink(s)}>
              <Icon />
              <b>{s.title}</b>
              <ArrowUpRight size={17} />
            </a>
          ) : (
            <div key={s.id}>
              <Icon />
              <b>{s.title}</b>
              <small>Sắp có</small>
            </div>
          )
        })}
      </div>
    </div>
  )
}
export function EssayHome({
  store,
  renderLessons,
  save,
}: {
  store: Store
  renderLessons: (group: CourseLesson[]) => React.ReactNode
  save: (i: number) => React.ReactNode
}) {
  const { progress: p } = store
  const { closed } = useSchool()
  const open = essayLessons.filter((l) => !closed.includes(l.id))
  const first = nextLessonIn(open, p)
  const start = first ?? open[0]
  const pct = progressOf(essayLessons, p)
  const count = essayLessons.reduce((n, l) => n + classQuestionCount(l), 0)
  return (
    <div className="essay-home">
      <section className="paper-head essay-heading">
        <div>
          <div className="eyebrow">
            <Feather size={19} /> IELTS ACADEMIC
          </div>
          <h1>
            Writing <span>Task 2</span>
          </h1>
          <div className="stats">
            <span>
              <BookOpen />
              {essayLessons.length} bài học
            </span>
            <span>
              <NotebookPen />
              {count} bài tập
            </span>
            <span>
              <Clock3 />
              40 phút
            </span>
          </div>
          <div className="welcome-actions">
            {start && (
              <a className="start" href={resumeLink(start, p)}>
                {!first ? 'Ôn lại' : pct || p.cursor?.[first.id] ? 'Tiếp tục học' : 'Bắt đầu học'}{' '}
                <ArrowRight size={17} />
              </a>
            )}
            <a href="#luyen-thi/task-2" className="secondary">
              <Timer />
              Luyện thi
            </a>
          </div>
        </div>
        <div className="writing-motif" aria-hidden>
          <Feather />
          <i />
          <i />
          <i />
          <i />
        </div>
      </section>
      <div className="section-title">
        <h2>Lộ trình học</h2>
        <b>{pct}% đã học</b>
      </div>
      <progress aria-label="Tiến độ Writing Task 2" value={pct} max={100} />
      <div className="module-map">
        {essayUnits.map((u, i) => (
          <a href={'#task-2/' + (i + 1)} key={u.id}>
            <small>{twoDigits(i + 1)}</small>
            {u.title}
          </a>
        ))}
      </div>
      <p className="teach-tip">
        <Presentation /> Mở một lesson và chọn <b>Trình chiếu</b> để dạy toàn màn hình.
      </p>
      {essayUnits.map((u, i) => {
        const group = essayLessons.filter((l) => l.chapter === u)
        const index = group[0].chapterIndex
        return (
          <section className="essay-module" id={'module-' + (i + 1)} key={u.id}>
            <div className="between-row">
              <a href={chapterLink(index)}>
                <small>CHƯƠNG {twoDigits(i + 1)}</small>
                <h3>
                  {u.title}
                  <ChevronRight size={18} />
                </h3>
              </a>
              {save(index)}
            </div>
            {renderLessons(group)}
          </section>
        )
      })}
    </div>
  )
}
