import { useState, useEffect } from 'react'
import { getDocument, type PDFDocumentProxy } from 'pdfjs-dist'
import {
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  ArrowLeft,
  BookOpen,
  LibraryBig,
  Expand,
} from 'lucide-react'
import part1 from '../757453162-Ielts-Tu-a-Den-Z-Writing 11-65.pdf?url'
import part2 from '../757453162-Ielts-Tu-a-Den-Z-Writing task 1.pdf?url'
import { Page } from './Reader'
import { lessons } from './course'

const pages = [
  ...Array.from({ length: 93 }, (_, i) => 12 + i),
  ...Array.from({ length: 20 }, (_, i) => 242 + i),
]
const documents = new Map<string, Promise<PDFDocumentProxy>>()
function getPDF(url: string) {
  if (!documents.has(url))
    documents.set(
      url,
      fetch(url)
        .then((r) => {
          if (!r.ok) throw Error()
          return r.arrayBuffer()
        })
        .then((data) => getDocument({ data }).promise)
        .catch((e) => {
          documents.delete(url)
          throw e
        }),
    )
  return documents.get(url)!
}
function Scan({ page, zoom }: { page: number; zoom: number }) {
  const [pdf, set] = useState<PDFDocumentProxy>()
  const [error, fail] = useState(false)
  const url = page < 67 ? part1 : part2
  useEffect(() => {
    let active = true
    getPDF(url)
      .then((doc) => {
        if (active) set(doc)
      })
      .catch(() => {
        if (active) fail(true)
      })
    return () => {
      active = false
    }
  }, [url])
  if (error)
    return (
      <p role="alert">
        Không thể đọc trang này.{' '}
        <a href={url} download>
          Tải tệp gốc
        </a>
      </p>
    )
  if (!pdf) return <p>Đang tải trang {page}…</p>
  return (
    <Page pdf={pdf} page={page - (page < 67 ? 11 : page < 105 ? 66 : 203)} zoom={zoom} label={page} />
  )
}
export function BookPages({
  list = pages,
  page,
  onChange,
  full = false,
}: {
  list?: number[]
  page: number
  onChange: (n: number) => void
  full?: boolean
}) {
  const [zoom, setZoom] = useState(100)
  const index = list.indexOf(page)
  return (
    <>
      <div className="page-controls">
        <button
          className="icon"
          title="Trang trước"
          disabled={index < 1}
          onClick={() => onChange(list[index - 1])}
        >
          <ChevronLeft />
        </button>
        <select
          aria-label="Chọn trang sách"
          value={page}
          onChange={(e) => onChange(Number(e.target.value))}
        >
          {list.map((n) => (
            <option value={n} key={n}>
              Trang {n}
            </option>
          ))}
        </select>
        <button
          className="icon"
          title="Trang sau"
          disabled={index === list.length - 1}
          onClick={() => onChange(list[index + 1])}
        >
          <ChevronRight />
        </button>
        <button
          className="icon"
          title="Thu nhỏ"
          onClick={() => setZoom(zoom - 25)}
          disabled={zoom <= 75}
        >
          <Minus />
        </button>
        {full && <small>{zoom}%</small>}
        <button
          className="icon"
          title="Phóng to"
          onClick={() => setZoom(zoom + 25)}
          disabled={zoom >= 250}
        >
          <Plus />
        </button>
        {!full && (
          <a className="icon" title="Mở toàn trang" href={'#sach/' + page}>
            <Expand />
          </a>
        )}
      </div>
      <Scan key={page} page={page} zoom={zoom} />
    </>
  )
}
export default function Original({ page }: { page: number }) {
  const n = pages.includes(page) ? page : 12
  const related = lessons.filter(
    (l) => l.pages?.includes(n) || (n > 104 && (l.key === n || l.tasks.some((t) => t.key === n))),
  )
  const turn = (p: number) => (location.hash = 'sach/' + p)
  return (
    <div className="original">
      <div className="between-row">
        <a href="#tong-quan" className="text">
          <ArrowLeft /> Tổng quan
        </a>
        <a href="#tu-sach" className="secondary">
          <LibraryBig /> Tủ sách cá nhân
        </a>
      </div>
      <h1>IELTS từ A đến Z · Writing Task 1</h1>
      <section className="panel original-book">
        <nav>
          <select value="" aria-label="Mục lục" onChange={(e) => turn(Number(e.target.value))}>
            <option disabled value="">
              Mục lục
            </option>
            {lessons
              .filter((l) => l.pages)
              .map((l) => (
                <option value={l.pages![0]} key={l.id}>
                  {l.pages![0]} · {l.title}
                </option>
              ))}
            <option value={242}>242 · Đáp án</option>
          </select>
          <a className="text" href={n > 104 ? '#sach/12' : '#sach/242'}>
            {n > 104 ? 'Bài học' : 'Đáp án'}
          </a>
          {related.length > 0 && (
            <select
              value=""
              aria-label="Đến bài liên quan"
              onChange={(e) => (location.hash = 'hoc/' + e.target.value)}
            >
              <option value="" disabled>
                Bài liên quan
              </option>
              {related.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.title}
                </option>
              ))}
            </select>
          )}
        </nav>
        <BookPages page={n} onChange={turn} full />
        <div className="related">
          {related.map((l) => (
            <a key={l.id} className="text" href={'#hoc/' + l.id}>
              <BookOpen /> {l.title}
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}
