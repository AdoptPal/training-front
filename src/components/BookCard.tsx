import { Link } from "react-router-dom";
import { Badge, Card, Group, Text, Button, Stack } from "@mantine/core";
import type { Book } from "../lib/types";

type Props = {
    book: Book;
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
};

export default function BookCard({ book, onToggle, onDelete }: Props) {
    return (
        <Card shadow="sm" radius="md" p="lg" withBorder>
            <Stack gap="xs">
                <Group justify="space-between" align="flex-start">
                    <div>
                        <Text component={Link} to={`/books/${book.id}`} fw={700} size="lg">
                            {book.title}
                        </Text>
                        <Text c="dimmed" size="sm">
                            {book.author} • {book.publicationYear}
                        </Text>
                    </div>
                    <Badge color={book.isAvailable ? "green" : "red"} variant="light">
                        {book.isAvailable ? "Disponible" : "No disponible"}
                    </Badge>
                </Group>

                <Group gap="xs">
                    <Badge variant="outline">{book.language}</Badge>
                    <Badge variant="outline">{book.genre}</Badge>
                    <Badge variant="outline">{book.pages} págs</Badge>
                </Group>

                <Group justify="flex-end" mt="xs">
                    <Button variant="light" onClick={() => onToggle(book.id)}>
                        Cambiar disponibilidad
                    </Button>
                    <Button color="red" variant="light" onClick={() => onDelete(book.id)}>
                        Eliminar
                    </Button>
                </Group>
            </Stack>
        </Card>
    );
}