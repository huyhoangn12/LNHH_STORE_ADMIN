import {
  DialogActions,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
} from "@mui/material";

import { Publisher } from "../../interface/publisher";
import * as Yup from "yup";
import { useFormik } from "formik";
import { DialogOptions } from "../../types/dialog.type";
import { pick } from "lodash";
import { PublisherAPI } from "../../api/publisher.api";

const PubSchema = Yup.object({
  name: Yup.string().required(),
  des: Yup.string().optional(),
});
export type PubFormValues = Yup.InferType<typeof PubSchema>;
const init_form_values: PubFormValues = {
  name: "",
  des: "",
};
type PubDialogOptions = {
  publisher: Publisher | undefined;
} & DialogOptions;
export const PubDialog: React.FC<PubDialogOptions> = ({
  publisher,
  ...dialog
}) => {
  const handleSubmit = async (value: PubFormValues) => {
    let adjust_publisher;
    if (publisher?._id) {
      adjust_publisher = await PublisherAPI.Update(publisher?._id, value);
    } else {
      adjust_publisher = await PublisherAPI.Create(value);
    }
    if (adjust_publisher) {
      dialog.OnDataCallback(adjust_publisher);
      handleOnClose();
    }
  };
  const form = useFormik({
    initialValues: publisher
      ? (pick(publisher, Object.keys(init_form_values)) as Publisher)
      : init_form_values,
    onSubmit: handleSubmit,
    validationSchema: PubSchema,
    validateOnBlur: true,
    enableReinitialize: true,
  });

  const handleOnClose = () => {
    form.resetForm();
    dialog.OnClose();
  };
  return (
    <Dialog fullWidth={true} open={dialog.isOpen}>
      <DialogTitle>
        <h4 className="f_s_30 f_w_700 primary-color">New Publisher</h4>
      </DialogTitle>
      <DialogContent>
        <TextField
          onChange={form.handleChange}
          value={form.values.name}
          name="name"
          autoFocus
          required
          margin="dense"
          id="name"
          label="Name"
          type="text"
          fullWidth
          variant="standard"
        />{" "}
        <p
          style={{
            color: "red",
            height: "10px",
            fontSize: "12px",
            fontWeight: "bold",
            marginBottom: "10px",
          }}
        >
          {form.errors.name}
        </p>
        <TextField
          onChange={form.handleChange}
          value={form.values.des}
          name="des"
          required
          margin="dense"
          id="des"
          label="Description"
          type="text"
          fullWidth
          variant="standard"
        />
        <p
          style={{
            color: "red",
            height: "10px",
            fontSize: "12px",
            fontWeight: "bold",
            marginBottom: "10px",
          }}
        >
          {form.errors.des}
        </p>
      </DialogContent>
      <DialogActions>
        <Button
          loading={form.isSubmitting}
          loadingPosition="start"
          variant="contained"
          type="submit"
          color="success"
          onClick={form.submitForm}
        >
          {publisher?._id ? "Update" : "Create"}
        </Button>
        <Button variant="outlined" color="error" onClick={handleOnClose}>
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  );
};
