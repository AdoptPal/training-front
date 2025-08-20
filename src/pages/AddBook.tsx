import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Alert, Container, Title } from "@mantine/core";
import BookForm from "../components/BookForm";
import { BooksApi } from "../lib/axios";
import type { Book } from "../lib/types";

function getErrorMessage(err: unknown): string {
    if (typeof err === "string") return err;
    if (err && typeof err === "object" && "message" in err) {
        try {
            return String((err as { message?: unknown }).message ?? "Error");
        } catch {
            /* ignore */
        }
    }
    return "Error inesperado. Intentá nuevamente.";
}

export default function AddBook() {
    const navigate = useNavigate();
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    const submit = async (payload: Omit<Book, "id">) => {
        try {
            setSubmitting(true);
            setError(null);
            await BooksApi.createBook(payload);
            navigate("/"); // vuelve al listado
        } catch (err: unknown) {
            setError(getErrorMessage(err));
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Container size="lg" py="xl">
            <Title mb="md">Agregar Libro</Title>
            {error && (
                <Alert color="red" mb="md">
                    {error}
                </Alert>
            )}
            <BookForm onSubmit={submit} submitting={submitting} />
        </Container>
    );
}