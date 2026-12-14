import { useEffect, useState } from 'react'
import { Download } from 'lucide-react'
import type { Book } from './books'

type Part = { url: string; first: number; last: number; size: number }

export function ExportPages({ book }: { book: Book }) {
  const [working, setWorking] = useState(false)
  const [parts, setParts] = useState<Part[]>([])
  const [error, setError] = useState('')
  useEffect(() => () => parts.forEach((p) => URL.revokeObjectURL(p.url)), [parts])
  async function extract() {
    setWorking(true)
    setError('')
    try {
      const { PDFDocument } = await import('pdf-lib')
      const source = await PDFDocument.load(await book.file.arrayBuffer())
      const files: { first: number; last: number; blob: Blob }[] = []
      async function collect(first: number, last: number): Promise<void> {
        const output = await PDFDocument.create()
        const indices = Array.from({ length: last - first + 1 }, (_, i) => first - 1 + i)
        const pages = await output.copyPages(source, indices)
        for (const page of pages) output.addPage(page)
        const bytes = await output.save()
        if (bytes.length < 32 * 1024 * 1024) {
          files.push({
            first,
            last,
            blob: new Blob([new Uint8Array(bytes)], { type: 'application/pdf' }),
          })
          return
        }
        if (first === last) throw new Error('oversize')
        const middle = Math.floor((first + last) / 2)
        await collect(first, middle)
        await collect(middle + 1, last)
      }
      await collect(book.first, book.last)
      setParts(
        files.map(({ first, last, blob }) => ({
          first,
          last,
          url: URL.createObjectURL(blob),
          size: blob.size,
        })),
      )
    } catch (err) {
      setError(
        err instanceof Error && err.message === 'oversize'
          ? 'Một trang riêng lẻ đã vượt giới hạn 32 MiB. Hãy chọn phạm vi khác.'
          : 'Không thể trích xuất các trang này. Kiểm tra quyền sao chép của tệp hoặc chọn ít trang hơn.',
      )
    } finally {
      setWorking(false)
    }
  }
  return (
    <div className="extract">
      {!parts.length && (
        <button className="secondary" disabled={working} onClick={extract}>
          <Download />
          {working ? 'Đang tách trang…' : 'Tách phần Task 1'}
        </button>
      )}
      {!!parts.length && <small>Tải xuống từng phần dưới 32 MiB</small>}
      {parts.map((p) => (
        <a
          className="text"
          key={p.first}
          href={p.url}
          download={'Task-1-trang-' + p.first + '-' + p.last + '.pdf'}
        >
          <Download /> Trang {p.first}–{p.last} ({Math.max(0.01, p.size / 1048576).toFixed(2)} MiB)
        </a>
      ))}
      {error && <p role="alert">{error}</p>}
    </div>
  )
}
