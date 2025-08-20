import { useMemo } from "react";
import { Button, Group, Stack, TextInput, NumberInput, Select, Switch } from "@mantine/core";
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error
import { useForm } from "@mantine/form";
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error
import type { Book } from "../lib/types";

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error
type Props = {
    initial?: Partial<Book>;
    onSubmit: (payload: Omit<Book, "id">) => void | Promise<void>;
    submitting?: boolean;
};

type FormValues = {
    title: string;
    author: string;
    publicationYear: number | string;
    language: string;
    genre: string;
    pages: number | string;
    isAvailable: boolean;
};

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error
export default function BookForm({ initial, onSubmit, submitting = false }: Props) {
    const LANGS = useMemo(
        () => ["Español", "Inglés", "Francés", "Italiano", "Alemán", "Portugués"],
        []
    );
    const GENRES = useMemo(
        () => [
            "Ficción",
            "No ficción",
            "Fantasía",
            "Ciencia",
            "Historia",
            "Romance",
            "Misterio",
            "Biografía",
            "Tecnología",
        ],
        []
    );

    const currentYear = new Date().getFullYear();

    const form = useForm<FormValues>({
        initialValues: {
            title: initial?.title ?? "",
            author: initial?.author ?? "",
            publicationYear: initial?.publicationYear ?? "",
            language: initial?.language ?? "",
            genre: initial?.genre ?? "",
            pages: initial?.pages ?? "",
            isAvailable: initial?.isAvailable ?? true,
        },
        validate: {
            title: (v) => (v.trim().length === 0 ? "El título es obligatorio" : null),
            author: (v) => (v.trim().length === 0 ? "El autor es obligatorio" : null),
            language: (v) => (v ? null : "El idioma es obligatorio"),
            genre: (v) => (v ? null : "El género es obligatorio"),
            pages: (v) => {
                const n = Number(v);
                if (Number.isNaN(n)) return "Ingresá un número";
                if (n <= 0) return "Debe ser mayor a 0";
                if (!Number.isInteger(n)) return "Tiene que ser un entero";
                return null;
            },
            publicationYear: (v) => {
                const n = Number(v);
                if (Number.isNaN(n)) return "Ingresá un año";
                if (!Number.isInteger(n)) return "Tiene que ser un entero";
                if (n < 1000 || n > currentYear) return `Entre 1000 y ${currentYear}`;
                return null;
            },
        },
        transformValues: (values) => ({
            ...values,
            title: values.title.trim(),
            author: values.author.trim(),
            publicationYear: Number(values.publicationYear),
            pages: Number(values.pages),
        }),
    });

    const handleSubmit = form.onSubmit(async (values) => {
        const payload: Omit<Book, "id"> = {
            title: values.title,
            author: values.author,
            publicationYear: values.publicationYear as number,
            language: values.language,
            genre: values.genre,
            pages: values.pages as number,
            isAvailable: values.isAvailable,
        };
        await onSubmit(payload);
    });

    return (
        <form onSubmit={handleSubmit}>
            <Stack gap="md">
                <TextInput
                    label="Título"
                    placeholder="Ej.: El nombre del viento"
                    withAsterisk
                    {...form.getInputProps("title")}
                    disabled={submitting}
                />

                <TextInput
                    label="Autor"
                    placeholder="Ej.: Patrick Rothfuss"
                    withAsterisk
                    {...form.getInputProps("author")}
                    disabled={submitting}
                />

                <Group grow>
                    <NumberInput
                        label="Año de publicación"
                        placeholder="Ej.: 2007"
                        withAsterisk
                        min={1000}
                        max={currentYear}
                        allowDecimal={false}
                        clampBehavior="strict"
                        {...form.getInputProps("publicationYear")}
                        disabled={submitting}
                    />

                    <NumberInput
                        label="Páginas"
                        placeholder="Ej.: 672"
                        withAsterisk
                        min={1}
                        allowDecimal={false}
                        clampBehavior="strict"
                        {...form.getInputProps("pages")}
                        disabled={submitting}
                    />
                </Group>

                <Group grow>
                    <Select
                        label="Idioma"
                        placeholder="Seleccioná un idioma"
                        data={LANGS}
                        searchable
                        clearable
                        withAsterisk
                        {...form.getInputProps("language")}
                        disabled={submitting}
                    />
                    <Select
                        label="Género"
                        placeholder="Seleccioná un género"
                        data={GENRES}
                        searchable
                        clearable
                        withAsterisk
                        {...form.getInputProps("genre")}
                        disabled={submitting}
                    />
                </Group>

                <Switch
                    label="Disponible para préstamo"
                    {...form.getInputProps("isAvailable", { type: "checkbox" })}
                    disabled={submitting}
                />

                <Group justify="flex-end" mt="sm">
                    <Button type="submit" loading={submitting}>
                        Guardar
                    </Button>
                </Group>
            </Stack>
        </form>
    );
}