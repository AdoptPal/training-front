export interface Book {
    id: string
    title: string
    author: string
    publicationYear: number
    language: string
    genre: string
    pages: number
    isAvailable: boolean
}

export interface CreateBookData {
    title: string
    author: string
    publicationYear: number
    language: string
    genre: string
    pages: number
    isAvailable?: boolean
}

export interface UpdateBookData extends Partial<CreateBookData> {
    isAvailable?: boolean
}
