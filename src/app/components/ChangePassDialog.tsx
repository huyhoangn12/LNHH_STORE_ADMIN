import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from "@mui/material";
import { enqueueSnackbar } from "notistack";
import { useEffect, useState } from "react";

type ChangePassDialogType = {
  isOpen: boolean;
  onClose: () => void;
  Callback: (current_pass: string, new_pass: string) => void;
};

type UpdatePassType = {
  current_pass: string;
  new_pass: string;
  confirm_pass: string;
};

export const ChangePassDialog: React.FC<ChangePassDialogType> = (props) => {
  const [pass, setPass] = useState<UpdatePassType>({
    current_pass: "",
    new_pass: "",
    confirm_pass: "",
  });

  useEffect(() => {
    return () => {
      setPass({ current_pass: "", new_pass: "", confirm_pass: "" });
    };
  }, []);
  const OnUpdateClicked = () => {
    if (!pass.current_pass || !pass.confirm_pass || !pass.new_pass) {
      enqueueSnackbar("enter all information!", { variant: "warning" });
      return;
    }

    if (pass.confirm_pass != pass.new_pass) {
      enqueueSnackbar("New password and Confirm password is not match!", {
        variant: "warning",
      });
      return;
    }

    props.Callback(pass.current_pass, pass.new_pass);
  };
  return (
    <Dialog
      fullWidth={true}
      open={props.isOpen}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      <DialogTitle id="alert-dialog-title">Update password</DialogTitle>
      <DialogContent>
        <DialogContentText id="alert-dialog-description">
          <div className=" col">
            <label className="form-label">Current Password</label>
            <input
              value={pass.current_pass}
              onChange={(e) =>
                setPass((old) => {
                  return { ...old, current_pass: e.target.value };
                })
              }
              type="password"
              className="form-control"
              placeholder="Password"
            />
          </div>
          <div className=" col" style={{ marginTop: "1rem" }}>
            <label className="form-label">New Password</label>
            <input
              value={pass.new_pass}
              onChange={(e) =>
                setPass((old) => {
                  return { ...old, new_pass: e.target.value };
                })
              }
              type="password"
              className="form-control"
              placeholder="Password"
            />
          </div>
          <div className=" col" style={{ marginTop: "1rem" }}>
            <label className="form-label">Confirm Password</label>
            <input
              value={pass.confirm_pass}
              onChange={(e) =>
                setPass((old) => {
                  return { ...old, confirm_pass: e.target.value };
                })
              }
              type="password"
              className="form-control"
              placeholder="Password"
            />
          </div>
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button
          variant="contained"
          style={{ background: "#A65B23" }}
          onClick={OnUpdateClicked}
        >
          Update
        </Button>
        <Button onClick={props.onClose}>cancel</Button>
      </DialogActions>
    </Dialog>
  );
};
