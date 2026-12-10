import { useState, type ReactElement } from 'react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';

type ConfirmDialogProps = {
    title: string;
    description: string;
    confirmLabel?: string;
    trigger: ReactElement;
    onConfirm: () => void;
};

export function ConfirmDialog({
    title,
    description,
    confirmLabel = 'Delete',
    trigger,
    onConfirm,
}: ConfirmDialogProps) {
    const [open, setOpen] = useState(false);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>{trigger}</DialogTrigger>
            <DialogContent className="border-[#d9cfc0] bg-[#fffdf8] text-[#2f2a24]">
                <DialogHeader>
                    <DialogTitle className="font-serif text-2xl">
                        {title}
                    </DialogTitle>
                    <DialogDescription className="text-sm leading-6 text-[#6f6558]">
                        {description}
                    </DialogDescription>
                </DialogHeader>

                <DialogFooter>
                    <button
                        type="button"
                        onClick={() => setOpen(false)}
                        className="rounded-full border border-[#d9cfc0] px-5 py-2 text-sm text-[#6f6558]"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setOpen(false);
                            onConfirm();
                        }}
                        className="rounded-full bg-[#8a4b3a] px-5 py-2 text-sm text-white transition-colors hover:bg-[#743d2f]"
                    >
                        {confirmLabel}
                    </button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
