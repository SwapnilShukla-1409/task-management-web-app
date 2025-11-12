import { Snackbar, Button } from '@mui/material';

interface Props {
  open: boolean;
  // MUI Snackbar onClose provides (event, reason). Accept optional args.
  onClose: (event?: React.SyntheticEvent | Event, reason?: string) => void;
  onUndo: () => void;
}

export default function UndoSnackbar({ open, onClose, onUndo }: Props) {
  return (
    <Snackbar
      open={open}
      onClose={(e, reason) => onClose(e, reason)}
      autoHideDuration={4000}
      message="Task deleted"
      action={<Button color="secondary" size="small" onClick={onUndo}>Undo</Button>}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
    />
  );
}


