import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Container, Title, Grid, Button, Alert, Skeleton } from "@mantine/core";
import type { Book } from "../lib/types";
import { BooksApi } from "../lib/axios";
import BookCard from "../components/BookCard";
import DeleteDialog from "../components/DeleteDialog";

export default function BooksList() {
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [deleteId, setDeleteId] = useState<number | null>(null);

    const load = async () => {
        try {
            setLoading(true);
            const data = await BooksApi.getBooks();
            setBooks(data);
            setError(null);
        } catch {
            setError("No se pudieron cargar los libros.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { load(); }, []);

    const handleToggle = async (id: number) => {
        const updated = await BooksApi.toggleAvailability(id);
        setBooks(prev => prev.map(b => (b.id === id ? updated : b)));
    };

    const handleDelete = async () => {
        if (deleteId == null) return;
        await BooksApi.deleteBook(deleteId);
        setDeleteId(null);
        load();
    };

    return (
        <Container size="lg" py="xl">
            <Title order={2} mb="md">Books</Title>
            <Button component={Link} to="/add" mb="lg">Agregar Libro</Button>

            {error && <Alert color="red" mb="md">{error}</Alert>}

            {loading ? (
                <Grid>
                    {Array.from({ length: 6 }).map((_, i) => (
                        <Grid.Col key={i} span={{ base: 12, sm: 6, md: 4 }}>
                            <Skeleton height={160} radius="md" />
                        </Grid.Col>
                    ))}
                </Grid>
            ) : (
                <Grid>
                    {books.map(b => (
                        <Grid.Col key={b.id} span={{ base: 12, sm: 6, md: 4 }}>
                            <BookCard
                                book={b}
                                onToggle={handleToggle}
                                onDelete={(id) => setDeleteId(id)}
                            />
                        </Grid.Col>
                    ))}
                </Grid>
            )}

            <DeleteDialog
                opened={deleteId != null}
                title={books.find(b => b.id === deleteId)?.title}
                onCancel={() => setDeleteId(null)}
                onConfirm={handleDelete}
            />
        </Container>
    );
}