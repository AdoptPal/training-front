import { useEffect, useMemo, useState } from 'react'
import {
    ActionIcon, Badge, Button, Container, Group, Loader, Select,
    Text, TextInput, Title, Pagination, SimpleGrid, Card, Stack
} from '@mantine/core'
import { notifications } from '@mantine/notifications'
import { IconSearch, IconTrash, IconToggleLeft, IconToggleRight, IconPlus } from '@tabler/icons-react'
import { getBooks, toggleAvailability, removeBook } from '@/lib/axios'
import type { Book } from '@/lib/types'
import { Link, useNavigate } from 'react-router-dom'
import DeleteDialog from '@/components/DeleteDialog'
import { ROUTES } from '@/routes/paths'

export default function BooksList() {
    const [books, setBooks] = useState<Book[]>([])
    const [loading, setLoading] = useState(true)
    const [query, setQuery] = useState('')
    const [lang, setLang] = useState<string | null>(null)
    const [avail, setAvail] = useState<string | null>(null)
    const navigate = useNavigate()
    const [deleteId, setDeleteId] = useState<string | null>(null)
    const [deleting, setDeleting] = useState(false)
    const [currentPage, setCurrentPage] = useState(1)
    const pageSize = 12

    const load = async () => {
        try {
            setLoading(true)
            const data = await getBooks()
            setBooks(data)
        } catch (e: any) {
            notifications.show({ color: 'red', title: 'Error cargando libros', message: e.message })
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => { load() }, [])

    const languages = useMemo(() => {
        const set = new Set(books.map(b => b.language).filter(Boolean))
        return Array.from(set).sort()
    }, [books])

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase()
        return books.filter(b => {
            const matchesQ =
                !q ||
                b.title.toLowerCase().includes(q) ||
                b.author.toLowerCase().includes(q) ||
                String(b.publicationYear).includes(q) ||
                b.genre.toLowerCase().includes(q) ||
                b.language.toLowerCase().includes(q)

            const matchesLang = !lang || b.language === lang
            const matchesAvail =
                !avail ||
                (avail === 'available' && b.isAvailable) ||
                (avail === 'unavailable' && !b.isAvailable)

            return matchesQ && matchesLang && matchesAvail
        })
    }, [books, query, lang, avail])

    // reset a pagina 1 cuando cambian filtros/busqueda
    useEffect(() => { setCurrentPage(1) }, [query, lang, avail])

    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
    const paginated = useMemo(() => {
        const start = (currentPage - 1) * pageSize
        return filtered.slice(start, start + pageSize)
    }, [filtered, currentPage])

    const onToggle = async (id: string, current: boolean) => {
        try {
            await toggleAvailability(id)
            notifications.show({
                color: 'green',
                message: current ? 'Marcado como No disponible' : 'Marcado como Disponible',
            })
            setBooks(bs => bs.map(b => (b.id === id ? { ...b, isAvailable: !b.isAvailable } : b)))
        } catch (e: any) {
            notifications.show({ color: 'red', message: e.message })
        }
    }

    const handleDelete = async () => {
        if (!deleteId) return
        try {
            setDeleting(true)
            await removeBook(deleteId)
            setBooks(bs => bs.filter(b => b.id !== deleteId))
            notifications.show({ color: 'green', message: 'Libro eliminado' })
            setDeleteId(null)
        } catch (e: any) {
            notifications.show({ color: 'red', message: e.message })
        } finally {
            setDeleting(false)
        }
    }

    if (loading) {
        return (
            <Container size="lg" py="xl">
                <Group justify="space-between" mb="md">
                    <Title>Libros</Title>
                    <Button leftSection={<IconPlus size={16} />} onClick={() => navigate(ROUTES.ADD_BOOK)}>
                        Agregar
                    </Button>
                </Group>
                <Loader />
            </Container>
        )
    }

    return (
        <Container size="lg" py="xl">
            <Group justify="space-between" mb="md">
                <Title>Libros</Title>
                <Button leftSection={<IconPlus size={16} />} onClick={() => navigate(ROUTES.ADD_BOOK)}>
                    Agregar
                </Button>
            </Group>

            <Group mb="md" gap="sm">
                <TextInput
                    placeholder="Buscar por título, autor, año, género, idioma…"
                    leftSection={<IconSearch size={16} />}
                    value={query}
                    onChange={(e) => setQuery(e.currentTarget.value)}
                    w={{ base: '100%', sm: 340 }}
                />
                <Select
                    placeholder="Idioma"
                    clearable
                    data={languages}
                    value={lang}
                    onChange={setLang}
                />
                <Select
                    placeholder="Disponibilidad"
                    clearable
                    data={[
                        { value: 'available', label: 'Disponible' },
                        { value: 'unavailable', label: 'No disponible' },
                    ]}
                    value={avail}
                    onChange={setAvail}
                />
            </Group>

            <Text c="dimmed" size="sm" mb="xs">
                {filtered.length} resultados · Página {currentPage} de {totalPages}
            </Text>

            <SimpleGrid cols={{ base: 1, sm: 2, md: 2, lg: 3 }} spacing="lg" mb="md">
                {paginated.map((b) => (
                    <Card
                        key={b.id}
                        withBorder
                        radius="lg"
                        shadow="sm"
                        p="lg"
                        bg="gray.0"
                        style={{ display: 'flex', flexDirection: 'column', minHeight: 320 }}
                    >
                        <Stack gap={6}>
                            <Text
                                fw={800}
                                size="lg"
                                component={Link}
                                to={`/books/${b.id}`}
                                c="black"
                                style={{ textDecoration: 'none' }}
                                lineClamp={2}
                            >
                                {b.title}
                            </Text>

                            <Badge
                                radius="xl"
                                variant="light"
                                color={b.isAvailable ? 'teal' : 'gray'}
                                style={{ alignSelf: 'flex-start' }}
                            >
                                {b.isAvailable ? 'DISPONIBLE' : 'NO DISPONIBLE'}
                            </Badge>
                        </Stack>

                        <Stack gap={6} style={{ flex: 1, marginTop: 8 }}>
                            <Text size="sm"><Text span c="dimmed">Autor: </Text><Text span fw={600}>{b.author}</Text></Text>
                            <Text size="sm"><Text span c="dimmed">Año: </Text><Text span fw={600}>{b.publicationYear}</Text></Text>
                            <Text size="sm"><Text span c="dimmed">Idioma: </Text><Text span fw={600}>{b.language}</Text></Text>
                            <Text size="sm"><Text span c="dimmed">Género: </Text><Text span fw={600}>{b.genre}</Text></Text>
                            <Text size="sm"><Text span c="dimmed">Páginas: </Text><Text span fw={600}>{b.pages}</Text></Text>
                        </Stack>

                        <Group justify="space-between" mt="auto" gap="sm" wrap="nowrap" align="center">
                            <Button
                                size="xs"
                                variant="transparent"
                                color={b.isAvailable ? 'orange' : 'teal'}
                                leftSection={b.isAvailable ? <IconToggleLeft size={16} /> : <IconToggleRight size={16} />}
                                onClick={() => onToggle(b.id, b.isAvailable)}
                                aria-label={b.isAvailable ? 'Marcar como no disponible' : 'Marcar como disponible'}
                            >
                                {b.isAvailable ? 'Marcar como NO disponible' : 'Marcar como disponible'}
                            </Button>

                            <ActionIcon
                                variant="transparent"
                                color="red"
                                onClick={() => setDeleteId(b.id)}
                                aria-label="Eliminar"
                                title="Eliminar"
                            >
                                <IconTrash size={18} />
                            </ActionIcon>
                        </Group>
                    </Card>
                ))}
            </SimpleGrid>

            {filtered.length === 0 && (
                <Text c="dimmed" ta="center" mt="lg">
                    No se encontraron resultados para tu búsqueda.
                </Text>
            )}

            {totalPages > 1 && (
                <Group justify="center" mt="md">
                    <Pagination total={totalPages} value={currentPage} onChange={setCurrentPage} />
                </Group>
            )}

            <DeleteDialog
                opened={deleteId !== null}
                onClose={() => setDeleteId(null)}
                onConfirm={handleDelete}
                loading={deleting}
            />
        </Container>
    )
}
