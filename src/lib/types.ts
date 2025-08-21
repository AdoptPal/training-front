export interface Book {
    id: number
    title: string
    author: string
    publicationYear: number
    language: string
    genre: string
    // Variantes posibles del campo de disponibilidad
    isAvailable?: boolean
    available?: boolean
    is_available?: boolean
    IsAvailable?: boolean
    isavailable?: boolean
    Is_Available?: boolean
    IS_AVAILABLE?: boolean
    availability?: boolean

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

type RawBook = Partial<Book> & {
    available?: boolean;
    isAvailable?: boolean;
    publicationYear?: number;
};

export interface UpdateBookData extends Partial<CreateBookData> {
    isAvailable?: boolean
}

export function normalizeBook(rb: RawBook): Book {
    return {
        id: Number(rb.id),
        title: rb.title ?? "",
        author: rb.author ?? "",
        publicationYear: Number(rb.publicationYear ?? 0),
        language: rb.language ?? "",
        genre: rb.genre ?? "",
        pages: Number(rb.pages ?? 0),
        isAvailable: rb.isAvailable ?? rb.available ?? false,
    };
}
