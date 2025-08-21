import { Card, Group, Text, Badge, ActionIcon, Button, Stack } from '@mantine/core'
import { IconToggleLeft, IconToggleRight, IconTrash, IconEye } from '@tabler/icons-react'
import { Link } from 'react-router-dom'
import type { Book } from '@/lib/types'

type BookCardProps = {
    book: Book
    onToggleAvailability?: (id: string, current: boolean) => void
    onDelete?: (id: string) => void
    showViewButton?: boolean
}

export default function BookCard({
                                     book,
                                     onToggleAvailability,
                                     onDelete,
                                     showViewButton = true,
                                 }: BookCardProps) {
    return (
        <Card withBorder radius="md" p="md">
            <Group justify="space-between" align="start" mb="sm">
                <Stack gap={2}>
                    <Text fw={700} fz="lg" lineClamp={2}>
                        {book.title}
                    </Text>
                    <Text c="dimmed" fz="sm">
                        {book.author}
                    </Text>
                </Stack>
                <Badge color={book.isAvailable ? 'teal' : 'gray'} variant="light">
                    {book.isAvailable ? 'Disponible' : 'No disponible'}
                </Badge>
            </Group>

            <Group gap="md" mb="md">
                <Badge variant="outline">{book.publicationYear}</Badge>
                <Badge variant="outline">{book.language}</Badge>
                <Badge variant="outline">{book.genre}</Badge>
                <Badge variant="outline">{book.pages} págs.</Badge>
            </Group>

            <Group justify="space-between">
                {showViewButton ? (
                    <Button
                        size="xs"
                        leftSection={<IconEye size={16} />}
                        component={Link}
                        to={`/books/${book.id}`}
                        variant="light"
                    >
                        Ver detalle
                    </Button>
                ) : <div />}

                <Group gap="xs">
                    {onToggleAvailability && (
                        <ActionIcon
                            variant="light"
                            color={book.isAvailable ? 'orange' : 'teal'}
                            onClick={() => onToggleAvailability(book.id, book.isAvailable)}
                            title="Alternar disponibilidad"
                            aria-label="Alternar disponibilidad"
                        >
                            {book.isAvailable ? <IconToggleLeft size={18} /> : <IconToggleRight size={18} />}
                        </ActionIcon>
                    )}

                    {onDelete && (
                        <ActionIcon
                            variant="light"
                            color="red"
                            onClick={() => onDelete(book.id)}
                            title="Eliminar"
                            aria-label="Eliminar"
                        >
                            <IconTrash size={18} />
                        </ActionIcon>
                    )}
                </Group>
            </Group>
        </Card>
    )
}



