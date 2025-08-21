import { Modal, Button, Group, Text } from '@mantine/core';

type DeleteDialogProps = {
    opened: boolean;
    onClose: () => void;
    onConfirm: () => void | Promise<void>;
    loading?: boolean;
    title?: string;
    message?: string;
    confirmLabel?: string;
    cancelLabel?: string;
};

export default function DeleteDialog({
                                         opened,
                                         onClose,
                                         onConfirm,
                                         loading = false,
                                         title = 'Eliminar libro',
                                         message = '¿Seguro que querés eliminar este libro?',
                                         confirmLabel = 'Eliminar',
                                         cancelLabel = 'Cancelar',
                                     }: DeleteDialogProps) {
    return (
        <Modal
            opened={opened}
            onClose={loading ? () => {} : onClose}
            title={title}
            centered
            withCloseButton={!loading}
            trapFocus
            closeOnEscape={!loading}
            closeOnClickOutside={!loading}
        >
            <Text size="sm" mb="md">{message}</Text>
            <Group justify="flex-end">
                <Button variant="default" onClick={onClose} disabled={loading}>
                    {cancelLabel}
                </Button>
                <Button color="red" onClick={onConfirm} loading={loading}>
                    {confirmLabel}
                </Button>
            </Group>
        </Modal>
    );
}
