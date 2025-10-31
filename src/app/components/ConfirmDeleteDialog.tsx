import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from "@mui/material";
import { useEffect, useState } from "react";

type ConfirmDeleteDialogType = {
  isOpen: boolean;
  content: string | undefined;
  onClose: () => void;
  onDelete: () => void;
};

export const ConfirmDeleteDialog: React.FC<ConfirmDeleteDialogType> = (
  props
) => {
  const [isLoading, setIsloading] = useState<boolean>(false);
  useEffect(() => {
    setIsloading(false);
  }, [props.isOpen]);
  return (
    <Dialog
      fullWidth={true}
      open={props.isOpen}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      <DialogTitle id="alert-dialog-title">{"Confirm Delete?"}</DialogTitle>
      <DialogContent>
        <DialogContentText id="alert-dialog-description">
          <span>
            {`Delete name:`}{" "}
            <span style={{ color: "red" }}>{props.content}</span>
          </span>
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button
          loading={isLoading}
          loadingPosition="start"
          onClick={() => {
            props.onDelete();
            setIsloading(true);
          }}
          variant="contained"
          color={"error"}
          autoFocus
        >
          Delete
        </Button>
        <Button onClick={props.onClose}>cancel</Button>
      </DialogActions>
    </Dialog>
  );
};
