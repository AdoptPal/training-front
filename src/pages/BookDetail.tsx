import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Container, Title, Text, Badge, Group, Button, Stack, Alert, Skeleton } from "@mantine/core";
import type { Book } from "../lib/types";
import { BooksApi } from "../lib/axios";
import DeleteDialog from "../components/DeleteDialog";

export default function BookDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [book, setBook] = useState<Book | null>(null);
    const [loading, setLoading] = useState(true);
    const [notFound, setNotFound] = useState(false);
    const [askDelete, setAskDelete] = useState(false);

    useEffect(() => {
        const load = async () => {
            try {
                setLoading(true);
                const data = await BooksApi.getBook(Number(id));
                setBook(data);
            } catch {
                setNotFound(true);
            } finally {
                setLoading(false);
            }
        };
        if (id) load();
    }, [id]);

    if (loading) {
        return (
            <Container size="md" py="xl">
                <Skeleton height={28} width={240} mb="md" />
                <Skeleton height={18} mb="sm" />
                <Skeleton height={18} mb="sm" />
                <Skeleton height={120} />
            </Container>
        );
    }

    if (notFound || !book) {
        return (
            <Container size="md" py="xl">
                <Alert color="red" title="Libro no encontrado" mb="md">
                    No pudimos encontrar el libro solicitado.
                </Alert>
                <Button component={Link} to="/">Volver al listado</Button>
            </Container>
        );
    }

    const toggle = async () => {
        const updated = await BooksApi.toggleAvailability(book.id);
        setBook(updated);
    };

    const handleDelete = async () => {
        await BooksApi.deleteBook(book.id);
        navigate("/");
    };

    return (
        <Container size="md" py="xl">
            <Stack gap="xs">
                <Group justify="space-between" align="flex-start">
                    <div>
                        <Title order={2}>{book.title}</Title>
                        <Text c="dimmed">{book.author} • {book.publicationYear}</Text>
                    </div>
                    <Badge color={book.isAvailable ? "green" : "red"} variant="light" mt={6}>
                        {book.isAvailable ? "Disponible" : "No disponible"}
                    </Badge>
                </Group>

                <Group gap="xs" mt="xs">
                    <Badge variant="outline">{book.language}</Badge>
                    <Badge variant="outline">{book.genre}</Badge>
                    <Badge variant="outline">{book.pages} págs</Badge>
                </Group>

                <Group mt="md">
                    <Button onClick={toggle}>Cambiar disponibilidad</Button>
                    <Button color="red" variant="light" onClick={() => setAskDelete(true)}>Eliminar</Button>
                    <Button variant="default" component={Link} to="/">Volver</Button>
                </Group>
            </Stack>

            <DeleteDialog
                opened={askDelete}
                title={book.title}
                onCancel={() => setAskDelete(false)}
                onConfirm={handleDelete}
            />
        </Container>
    );
}