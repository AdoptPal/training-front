import axios from 'axios'
import type { Book, CreateBookData } from './types'

const api = axios.create({
    baseURL: 'http://localhost:8080',
    headers: { 'Content-Type': 'application/json' },
})

function normalizeBook(b: any): Book {
    return {
        id: b.id,
        title: b.title,
        author: b.author,
        publicationYear: Number(b.publicationYear),
        language: b.language,
        genre: b.genre,
        pages: Number(b.pages),
        // si el back manda available, lo mapeo a isAvailable
        isAvailable: b.isAvailable ?? b.available ?? false,
    }
}

const BOOKS_API = '/api/books'

export async function getBooks(): Promise<Book[]> {
    const { data } = await api.get(BOOKS_API)
    return Array.isArray(data) ? data.map(normalizeBook) : []
}

export async function getBook(id: string): Promise<Book> {
    const { data } = await api.get(`${BOOKS_API}/${id}`)
    return normalizeBook(data)
}

export async function toggleAvailability(id: string): Promise<void> {
    await api.put(`${BOOKS_API}/${id}/available`)
}

export async function removeBook(id: string): Promise<void> {
    await api.delete(`${BOOKS_API}/${id}`)
}

export async function createBook(book: CreateBookData): Promise<void> {
    const { isAvailable, ...rest } = book as any
    const payload = { ...rest, available: isAvailable ?? true }
    await api.post(BOOKS_API, payload)
}

export default api
