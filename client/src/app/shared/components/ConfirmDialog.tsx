import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from "@mui/material";
import { useId } from "react";

type Props = {
    open: boolean;
    title: string;
    message: string;
    confirmLabel?: string;
    onConfirm: () => void;
    onCancel: () => void;
};

/** Generic "are you sure?" dialog for destructive actions. */
export default function ConfirmDialog({
    open, title, message, confirmLabel = 'Confirm', onConfirm, onCancel
}: Props) {
    const titleId = useId();
    const descriptionId = useId();

    return (
        <Dialog open={open} onClose={onCancel} aria-labelledby={titleId} aria-describedby={descriptionId}>
            <DialogTitle id={titleId}>{title}</DialogTitle>
            <DialogContent>
                <DialogContentText id={descriptionId}>{message}</DialogContentText>
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 2 }}>
                {/* Focus the safe option by default so Enter doesn't trigger the destructive action */}
                <Button color="inherit" onClick={onCancel} autoFocus>
                    Cancel
                </Button>
                <Button color="error" variant="contained" onClick={onConfirm}>
                    {confirmLabel}
                </Button>
            </DialogActions>
        </Dialog>
    );
}
