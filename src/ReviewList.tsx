import { useState } from 'react'
import {
  Check,
  ArrowLeft,
  ArrowRight,
  PencilLine,
  TextCursorInput,
  ChevronRight,
  CircleCheck,
  RotateCcw,
} from 'lucide-react'
import { type ReviewItem } from './attempts'
import type { Store } from './progress'

import { paths, tabFor } from './path'
function label({ lesson, index }: ReviewItem) {
  const block = paths[lesson.id][tabFor(lesson, index)]
  return (
    (lesson.essayGuides ? 'Task 2 · ' : '') +
    lesson.lessonLabel +
    ' · ' +
    block.title +
    ' · Câu ' +
    (index + 2 - block.range![0])
  )
}

export default function ReviewList({ store, items }: { store: Store; items: ReviewItem[] }) {
  const [filter, setFilter] = useState(0)
  const [lastRemoved, rememberRemoved] = useState<ReviewItem>()
  const { progress, update } = store
  const groups = [
    { name: 'Tất cả', members: items },
    { name: 'Ngữ pháp', members: items.filter((item) => item.task.grammar) },
    { name: 'Câu ngắn', members: items.filter((item) => !item.task.grammar && item.task.short) },
    { name: 'Bài viết', members: items.filter((item) => !item.task.grammar && !item.task.short) },
    { name: 'Đang sửa', members: items.filter((item) => item.editing) },
  ]
  const current = groups[filter].members
  function open(item: ReviewItem) {
    location.hash = 'tap/' + item.lesson.id + '/' + (item.index + 1)
  }
  return (
    <div className="review-list">
      <a className="text" href="#luyen-tap">
        <ArrowLeft /> Luyện tập
      </a>
      <h1 className="page-name">Câu cần ôn</h1>
      {lastRemoved && (
        <div className="review-actions" role="status">
          <span>
            Đã bỏ “{label(lastRemoved)}” của bài “{lastRemoved.lesson.title}” khỏi danh sách ôn.
          </span>
          <button
            className="text"
            onClick={() => {
              const key = lastRemoved.id
              update({
                answers: {
                  ...progress.answers,
                  [key]: { ...progress.answers[key], reviewed: false },
                },
              })
              rememberRemoved(undefined)
              setFilter(0)
            }}
          >
            <RotateCcw /> Hoàn tác
          </button>
        </div>
      )}
      {items.length ? (
        <>
          <div className="panel review-head">
            <div>
              <h2>{items.length} câu cần xem lại</h2>
              <p>
                Đọc gợi ý rồi sửa và nộp lại. Nếu cách viết khác mẫu vẫn đúng, chọn “Đã hiểu” để bỏ
                câu khỏi danh sách.
              </p>
            </div>
            <button className="primary" disabled={!current.length} onClick={() => open(current[0])}>
              <RotateCcw size={17} /> Ôn ngay
            </button>
          </div>
          <div className="review-filters">
            {groups.map((g, i) => (
              <button key={i} aria-pressed={filter === i} onClick={() => setFilter(i)}>
                {g.name} <span>{g.members.length}</span>
              </button>
            ))}
          </div>
          <div className="review-rows">
            {current.map((item) => {
              const { lesson, id, task, reason, editing } = item
              const answer = progress.answers[id]
              return (
                <div className="panel review-card" key={id}>
                  <button className="review-open" onClick={() => open(item)}>
                    <span className="number">
                      {task.short ? <TextCursorInput /> : <PencilLine />}
                    </span>
                    <span className="review-copy">
                      <small>
                        {label(item)}
                        {editing ? ' · Đang sửa' : ''}
                      </small>
                      <strong>{lesson.title}</strong>
                      <span>{task.prompt}</span>
                    </span>
                    <ChevronRight size={18} />
                  </button>
                  <div className="review-row-action">
                    <span>
                      {editing
                        ? store.failed
                          ? 'Bạn đang sửa câu trả lời.'
                          : 'Bạn đang sửa câu trả lời. Bản nháp đã được giữ lại.'
                        : reason}
                    </span>
                    <button
                      className="text"
                      onClick={() => {
                        rememberRemoved(item)
                        update({
                          answers: { ...progress.answers, [id]: { ...answer, reviewed: true } },
                        })
                      }}
                    >
                      <Check /> Đã hiểu
                    </button>
                  </div>
                </div>
              )
            })}
            {!current.length && (
              <div className="panel empty">
                <CircleCheck />
                <h3>Nhóm này không có câu cần ôn</h3>
                <button className="text" onClick={() => setFilter(0)}>
                  Xem tất cả
                </button>
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="panel empty">
          <CircleCheck />
          <h3>Chưa có câu nào cần ôn</h3>
          <p>Sau mỗi lần nộp, những câu có điểm cần kiểm tra sẽ xuất hiện tại đây.</p>
          <a className="primary" href="#luyen-tap">
            Luyện tập <ArrowRight size={17} />
          </a>
        </div>
      )}
    </div>
  )
}
