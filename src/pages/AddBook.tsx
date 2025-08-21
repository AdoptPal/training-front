import { useState } from 'react'
import { Container, Title, Text } from '@mantine/core'
import { useNavigate } from 'react-router-dom'
import BookForm from '@/components/BookForm'
import { createBook } from '@/lib/axios'
import type { CreateBookData } from '@/lib/types'

export default function AddBook() {
    const navigate = useNavigate()
    const [error, setError] = useState<string | null>(null)

    const handleSubmit = async (values: CreateBookData) => {
        setError(null)
        try {
            await createBook(values)
            navigate('/books')
        } catch (e: any) {
            let msg = 'Ocurrió un error al crear el libro'
            if (e?.response?.data?.message) {
                msg = e.response.data.message
            } else if (e?.message) {
                msg = e.message
            }
            setError(msg)
            console.error(e)
        }
    }

    return (
        <Container size="lg" py="xl">
            <Title mb="lg">Agregar Libro</Title>
            {error && (
                <Text c="red" mb="sm">
                    {error}
                </Text>
            )}
            <BookForm submitLabel="Crear" onSubmit={handleSubmit} onCancel={() => navigate('/books')} />
        </Container>
    )
}
