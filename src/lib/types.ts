export interface Book {
    id: number
    title: string
    author: string
    publicationYear: number
    language: string
    genre: string
    isAvailable: boolean
    pages: number
    description?: string
    isbn?: string
}

export interface CreateBookData {
    title: string
    author: string
    publicationYear: number
    language: string
    genre: string
    pages: number
    isAvailable: boolean
    description?: string
    isbn?: string
}

export interface UpdateBookData extends Partial<CreateBookData> {
    isAvailable?: boolean
}
