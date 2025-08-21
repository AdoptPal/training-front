import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Container, Title, Text, Group, Badge, Loader, Button, Stack, Paper } from '@mantine/core'
import { getBook } from '@/lib/axios'
import type { Book } from '@/lib/types'

export default function BookDetail() {
    const { id } = useParams<{ id: string }>()
    const [book, setBook] = useState<Book | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const load = async () => {
            try {
                if (id) {
                    const data = await getBook(id)
                    setBook(data)
                }
            } finally {
                setLoading(false)
            }
        }
        load()
    }, [id])

    if (loading) {
        return (
            <Container size="lg" py="xl">
                <Loader />
            </Container>
        )
    }

    if (!book) {
        return (
            <Container size="lg" py="xl">
                <Title order={3}>Libro no encontrado</Title>
                <Button mt="md" component={Link} to="/books">
                    Volver
                </Button>
            </Container>
        )
    }

    return (
        <Container size="lg" py="xl">
            <Group justify="space-between" mb="lg">
                <Title>{book.title}</Title>
                <Badge color={book.isAvailable ? 'teal' : 'gray'}>
                    {book.isAvailable ? 'Disponible' : 'No disponible'}
                </Badge>
            </Group>

            <Paper withBorder p="md" radius="md">
                <Stack>
                    <Text><strong>Autor:</strong> {book.author}</Text>
                    <Text><strong>Año:</strong> {book.publicationYear}</Text>
                    <Text><strong>Idioma:</strong> {book.language}</Text>
                    <Text><strong>Género:</strong> {book.genre}</Text>
                    <Text><strong>Páginas:</strong> {book.pages}</Text>
                </Stack>
            </Paper>

            <Button mt="lg" component={Link} to="/books">
                Volver a la lista
            </Button>
        </Container>
    )
}
