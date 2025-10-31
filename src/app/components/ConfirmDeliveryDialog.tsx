import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from "@mui/material";

type ConfirmDeliveryDialogType = {
  isOpen: boolean;
  OnOK: () => void;
  OnCancel: () => void;
};

export const ConfirmDeliveryDialog: React.FC<ConfirmDeliveryDialogType> = (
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
          <span>Delivery this order?</span>
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button variant="contained" color={"success"} onClick={props.OnOK}>
          OK
        </Button>
        <Button onClick={props.OnCancel} color={"error"}>
          cancel
        </Button>
      </DialogActions>
    </Dialog>
  );
};
