import { Button, Group, NumberInput, Stack, Switch, TextInput } from '@mantine/core'
import { useForm } from '@mantine/form'
import type { CreateBookData } from '@/lib/types'

type BookFormProps = {
    initial?: Partial<CreateBookData>
    submitLabel?: string
    onSubmit: (values: CreateBookData) => void | Promise<void>
    onCancel?: () => void
}

export default function BookForm({
                                     initial,
                                     submitLabel = 'Guardar',
                                     onSubmit,
                                     onCancel,
                                 }: BookFormProps) {
    const form = useForm<CreateBookData>({
        initialValues: {
            title: initial?.title ?? '',
            author: initial?.author ?? '',
            publicationYear: initial?.publicationYear ?? new Date().getFullYear(),
            language: initial?.language ?? '',
            genre: initial?.genre ?? '',
            pages: initial?.pages ?? 100,
            isAvailable: initial?.isAvailable ?? true,
        },
        validate: {
            title: (v) => (v.trim().length < 2 ? 'El título es obligatorio' : null),
            author: (v) => (v.trim().length < 2 ? 'El autor es obligatorio' : null),
            language: (v) => (v.trim().length < 2 ? 'El idioma es obligatorio' : null),
            genre: (v) => (v.trim().length < 2 ? 'El género es obligatorio' : null),
            publicationYear: (v) => {
                const current = new Date().getFullYear()
                return v < 1 || v > current ? `El año debe ser entre 1 y ${current}` : null
            },
            pages: (v) => (v < 1 ? 'Las páginas deben ser al menos 1' : null),
        },
        transformValues: (values) => ({
            ...values,
            publicationYear: Number(values.publicationYear),
            pages: Number(values.pages),
        }),
    })

    return (
        <form onSubmit={form.onSubmit(onSubmit)} noValidate>
            <Stack gap="md">
                <TextInput
                    label="Título"
                    placeholder="Escribir..."
                    withAsterisk
                    {...form.getInputProps('title')}
                />

                <TextInput
                    label="Autor"
                    placeholder="Escribir..."
                    withAsterisk
                    {...form.getInputProps('author')}
                />

                <Group grow>
                    <NumberInput
                        label="Año de publicación"
                        placeholder="Escribir..."
                        withAsterisk
                        min={1}
                        max={3000}
                        {...form.getInputProps('publicationYear')}
                    />
                    <NumberInput
                        label="Páginas"
                        placeholder="Escribir..."
                        withAsterisk
                        min={1}
                        {...form.getInputProps('pages')}
                    />
                </Group>

                <Group grow>
                    <TextInput
                        label="Idioma"
                        placeholder="Escribir..."
                        withAsterisk
                        {...form.getInputProps('language')}
                    />
                    <TextInput
                        label="Género"
                        placeholder="Escribir..."
                        withAsterisk
                        {...form.getInputProps('genre')}
                    />
                </Group>

                <Switch
                    label="Disponible"
                    {...form.getInputProps('isAvailable', { type: 'checkbox' })}
                />

                <Group justify="flex-end" mt="sm">
                    {onCancel && (
                        <Button variant="default" onClick={onCancel}>
                            Cancelar
                        </Button>
                    )}
                    <Button type="submit">{submitLabel}</Button>
                </Group>
            </Stack>
        </form>
    )
}
