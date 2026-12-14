export type Book = {
  chapter?: number
  name: string
  file: File
  first: number
  last: number
  page: number
}

function library() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open('ielts-pdf', 1)
    request.onupgradeneeded = () => request.result.createObjectStore('books')
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

export async function readBooks(): Promise<Book[]> {
  const db = await library()
  return new Promise((resolve, reject) => {
    const request = db.transaction('books').objectStore('books').getAll()
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
    db.close()
  })
}

export async function save(book: Book) {
  const db = await library()
  return new Promise<void>((resolve, reject) => {
    const transaction = db.transaction('books', 'readwrite')
    transaction.objectStore('books').put(book, book.name)
    transaction.oncomplete = () => resolve()
    transaction.onabort = () => reject(transaction.error)
    db.close()
  })
}
