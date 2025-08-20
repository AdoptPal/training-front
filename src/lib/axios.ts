import axios from "axios";
import type { Book } from "./types";

export const api = axios.create({
    baseURL: "http://localhost:8080/api",
    headers: { "Content-Type": "application/json" },
});


export const BooksApi = {
    async getBooks(): Promise<Book[]> {
        const { data } = await api.get<Book[]>("/books");
        return data;
    },

    async getBook(id: number): Promise<Book> {
        const { data } = await api.get<Book>(`/books/${id}`);
        return data;
    },

    async createBook(payload: Omit<Book, "id">): Promise<void> {
        await api.post("/books", payload);
    },

    async toggleAvailability(id: number): Promise<Book> {
        const { data } = await api.put<Book>(`/books/${id}/available`);
        return data;
    },

    async deleteBook(id: number): Promise<void> {
        await api.delete(`/books/${id}`);
    },
} as const;