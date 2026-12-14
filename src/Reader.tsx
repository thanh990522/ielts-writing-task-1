import { useEffect, useRef, useState } from 'react'
import { getDocument, GlobalWorkerOptions, type PDFDocumentProxy } from 'pdfjs-dist'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, FileUp, Minus, Plus } from 'lucide-react'
import { readBooks, save, type Book } from './books'
import { chapters } from './course'
import { ExportPages } from './ExportPages'
import { words } from './review'

GlobalWorkerOptions.workerSrc = workerUrl

export function Page({
  pdf,
  page,
  zoom,
  label = page,
}: {
  pdf: PDFDocumentProxy
  page: number
  zoom: number
  label?: number
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [error, setError] = useState(false)
  useEffect(() => {
    let active = true
    let cancel = () => {}
    async function draw() {
      const sheet = await pdf.getPage(page)
      if (!active || !canvas.current) return
      const size = sheet.getViewport({ scale: 1 })
      const viewport = sheet.getViewport({ scale: Math.min(1750 / size.width, 3000 / size.height) })
      const element = canvas.current
      element.width = viewport.width
      element.height = viewport.height
      const drawing = sheet.render({ canvas: element, viewport })
      cancel = () => drawing.cancel()
      await drawing.promise
      sheet.cleanup()
    }
    draw().catch(() => {
      if (active) setError(true)
    })
    return () => {
      active = false
      cancel()
    }
  }, [pdf, page])
  return (
    <div className="sheet">
      {error ? (
        <p>Trang này không hiển thị được. Hãy kiểm tra tệp PDF.</p>
      ) : (
        <canvas ref={canvas} aria-label={'Trang ' + label} style={{ width: zoom + '%' }} />
      )}
    </div>
  )
}

export default function Reader({ section }: { section?: string }) {
  const [books, setBooks] = useState<Book[]>([])
  const [book, setBook] = useState<Book>()
  const [pdf, setPdf] = useState<PDFDocumentProxy>()
  const [choosing, setChoosing] = useState(false)
  const [zoom, setZoom] = useState(100)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => {
    readBooks()
      .then((stored) => {
        setBooks(stored)
        const selected = stored.find((item) => encodeURIComponent(item.name) === section)
        if (selected) void open(selected.file, selected)
      })
      .catch(() => setError('Trình duyệt đang chặn lưu PDF. Bạn vẫn có thể mở tệp trong phiên này.'))
  }, [])
  useEffect(
    () => () => {
      void pdf?.destroy()
    },
    [pdf],
  )

  async function open(file: File, existing?: Book) {
    setBusy(true)
    setError('')
    try {
      const doc = await getDocument({ data: await file.arrayBuffer() }).promise
      setBook(existing || { file, name: file.name, first: 1, last: doc.numPages, page: 1 })
      setPdf(doc)
      setZoom(100)
      setChoosing(!existing)
    } catch {
      setError('Không thể đọc tệp. Hãy chọn một tệp PDF hợp lệ đã mở khóa.')
    } finally {
      setBusy(false)
    }
  }
  function remember(value: Book) {
    setBook(value)
    setBooks((previous) => [value, ...previous.filter((b) => b.name !== value.name)])
    save(value).catch(() => setError('Không đủ bộ nhớ để lưu PDF. Bạn vẫn có thể đọc trong phiên này.'))
  }
  function shelf() {
    if (section) location.hash = 'tu-sach'
    setPdf(undefined)
    setBook(undefined)
  }
  const first = choosing ? 1 : (book?.first ?? 1)
  const last = choosing ? (pdf?.numPages ?? 1) : (book?.last ?? 1)
  function turn(page: number) {
    if (!book || !Number.isInteger(page) || page < first || page > last) return
    const newBook = { ...book, page }
    if (choosing) setBook(newBook)
    else remember(newBook)
  }
  return (
    <div className="reader">
      {error && <p role="alert">{error}</p>}
      {pdf && book ? (
        <>
          <button className="text" onClick={shelf}>
            <ArrowLeft /> Tủ sách PDF
          </button>
          <h2>{book.name}</h2>
          {choosing ? (
            <form
              className="range panel"
              onSubmit={(e) => {
                e.preventDefault()
                const form = new FormData(e.currentTarget)
                const start = Number(form.get('first'))
                const end = Number(form.get('last'))
                const name = String(form.get('name')).trim()
                if (!name || end < start)
                  return setError('Nhập tên tài liệu và chọn trang cuối từ trang đầu trở đi.')
                if (books.some((b) => b.name === name && b.file !== book.file))
                  return setError('Tên này đã có trong tủ sách. Hãy chọn tên khác.')
                setError('')
                remember({
                  ...book,
                  name,
                  first: start,
                  last: end,
                  page: start,
                  chapter: Number(form.get('chapter')),
                })
                setChoosing(false)
              }}
            >
              <p>
                Chọn các trang thuộc Writing Task 1 theo số trang PDF. Dùng thanh chuyển trang bên dưới
                để xem trước.
              </p>
              <label>
                Tên tài liệu
                <input required name="name" defaultValue={book.name} />
              </label>
              <label>
                Gắn vào chương
                <select name="chapter" defaultValue={book.chapter ?? -1}>
                  <option value={-1}>Chỉ lưu trong tủ sách</option>
                  {chapters.map((chapter, i) => (
                    <option key={i} value={i}>
                      {chapter.title}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Từ trang
                <input
                  type="number"
                  min={1}
                  max={pdf.numPages}
                  required
                  name="first"
                  defaultValue={book.first}
                />
              </label>
              <label>
                Đến trang
                <input
                  type="number"
                  min={1}
                  max={pdf.numPages}
                  required
                  name="last"
                  defaultValue={book.last}
                />
              </label>
              <button className="primary">Lưu phần Task 1</button>
            </form>
          ) : (
            <div className="between-row reader-actions">
              <button className="text" onClick={() => setChoosing(true)}>
                Chọn lại phạm vi trang
              </button>
              <ExportPages book={book} />
            </div>
          )}
          <div className="reader-nav">
            <button
              className="icon"
              title="Trang trước"
              disabled={book.page === first}
              onClick={() => turn(book.page - 1)}
            >
              <ChevronLeft />
            </button>
            <input
              type="number"
              key={book.page}
              aria-label="Đi đến trang"
              defaultValue={book.page}
              min={first}
              max={last}
              onKeyDown={(e) => {
                if (e.key === 'Enter') e.currentTarget.blur()
              }}
              onBlur={(e) => {
                turn(Number(e.target.value))
                e.target.value = String(book.page)
              }}
            />{' '}
            / {last}
            <button
              className="icon"
              title="Trang sau"
              disabled={book.page === last}
              onClick={() => turn(book.page + 1)}
            >
              <ChevronRight />
            </button>
            <button
              className="icon"
              title="Thu nhỏ"
              disabled={zoom === 75}
              onClick={() => setZoom(zoom - 25)}
            >
              <Minus />
            </button>
            {zoom}%
            <button
              className="icon"
              title="Phóng to"
              disabled={zoom === 225}
              onClick={() => setZoom(zoom + 25)}
            >
              <Plus />
            </button>
          </div>
          <Page key={book.page} pdf={pdf} page={book.page} zoom={zoom} />
          {!choosing && <Scratchpad key={book.name} name={book.name} />}
        </>
      ) : (
        <>
          <h1>Tủ sách PDF</h1>
          <div className="panel empty">
            <FileUp />
            <h3>Đọc tài liệu Writing Task 1</h3>
            <p>
              Chọn sách trên thiết bị, sau đó chọn phạm vi trang Task 1. PDF được đọc và lưu ngay trong
              trình duyệt của bạn.
            </p>
            <input
              hidden
              type="file"
              accept=".pdf,application/pdf"
              ref={input}
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) void open(file)
                e.target.value = ''
              }}
            />
            <button className="primary" disabled={busy} onClick={() => input.current?.click()}>
              {busy ? 'Đang mở tệp…' : 'Chọn tệp PDF'}
            </button>
            <small>
              Bạn có thể gắn những trang đã chọn vào một chương hoặc tách thành các tệp dưới 32 MiB.
            </small>
          </div>
          {books.map((b) => (
            <button key={b.name} className="book panel" disabled={busy} onClick={() => open(b.file, b)}>
              <BookOpen /> {b.name}
              <small>
                Trang {b.page} · {b.first}–{b.last}
              </small>
              <ChevronRight />
            </button>
          ))}
        </>
      )}
    </div>
  )
}

function Scratchpad({ name }: { name: string }) {
  const key = 'ielts-pad-' + name
  const [value, setValue] = useState(() => localStorage.getItem(key) || '')
  const [failed, setFailed] = useState(false)
  return (
    <div className="panel notes">
      <h3>Nháp khi đọc sách</h3>
      <textarea
        rows={6}
        value={value}
        placeholder="Ghi chú hoặc viết câu trả lời trong khi đối chiếu với sách…"
        onChange={(e) => {
          setValue(e.target.value)
          try {
            localStorage.setItem(key, e.target.value)
            setFailed(false)
          } catch {
            setFailed(true)
          }
        }}
      />
      <small>
        {words(value).length} từ ·{' '}
        {failed ? 'Không thể lưu bản nháp' : 'Tự động lưu trong trình duyệt này'}
      </small>
    </div>
  )
}
