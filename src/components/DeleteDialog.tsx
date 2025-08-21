import { Button, Group, Modal, Text } from "@mantine/core";

type Props = {
    opened: boolean;
    title?: string;
    onCancel: () => void;
    onConfirm: () => void;
};

export default function DeleteDialog({ opened, title, onCancel, onConfirm }: Props) {
    return (
        <Modal opened={opened} onClose={onCancel} title="Confirmar eliminación" centered>
            <Text mb="md">
                ¿Seguro que querés eliminar {title ? `“${title}”` : "este libro"}? Esta acción no se puede deshacerdeshacer.️
            </Text>
            <Group justify="flex-end">
                <Button variant="default" onClick={onCancel}>Cancelar</Button>
                <Button color="red" onClick={onConfirm}>Eliminar</Button>
            </Group>
        </Modal>
    );
}