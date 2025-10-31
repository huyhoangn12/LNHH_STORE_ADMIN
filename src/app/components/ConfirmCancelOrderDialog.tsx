import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from "@mui/material";

type ConfirmCancelDialogType = {
  isOpen: boolean;
  OnOK: () => void;
  OnClose: () => void;
};

export const ConfirmCancelDialog: React.FC<ConfirmCancelDialogType> = (
  props
) => {
  return (
    <Dialog
      fullWidth={true}
      open={props.isOpen}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      <DialogTitle id="alert-dialog-title">Confirm</DialogTitle>
      <DialogContent>
        <DialogContentText id="alert-dialog-description">
          <span>Cancel this order?</span>
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button variant="contained" color={"success"} onClick={props.OnOK}>
          OK
        </Button>
        <Button onClick={props.OnClose}>close</Button>
      </DialogActions>
    </Dialog>
  );
};
