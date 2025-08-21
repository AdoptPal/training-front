import axios from "axios";
import {type Book, normalizeBook} from "./types";

export const api = axios.create({
    baseURL: "http://localhost:8080/api",
    headers: { "Content-Type": "application/json" },
});


export const BooksApi = {
    async getBooks(): Promise<Book[]> {
        const { data } = await api.get<Book[]>("/books");
        // normaliza cada libro
        return data.map(normalizeBook);
    },


    async getBook(id: number): Promise<Book> {
        const { data } = await api.get(`/books/${id}`);
        return normalizeBook(data);
    },

    async createBook(payload: Omit<Book, "id">): Promise<void> {
        await api.post("/books", payload);
    },

    async toggleAvailability(id: number): Promise<Book> {
        const { data } = await api.put(`/books/${id}/available`);
        return normalizeBook(data);
    },

    async deleteBook(id: number): Promise<void> {
        await api.delete(`/books/${id}`);
    },
} as const;