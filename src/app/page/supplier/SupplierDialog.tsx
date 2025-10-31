import {
  DialogActions,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
} from "@mui/material";
import { Supplier } from "../../interface/supplier";
import { useFormik } from "formik";
import * as Yup from "yup";
import { DialogOptions } from "../../types/dialog.type";
import { SupApi } from "../../api/supplier.api";
import { pick } from "lodash";

const SupSchema = Yup.object({
  name: Yup.string().required(),
  phone: Yup.string()
    .test("is-phone", "phone must be numeric", function (value) {
      return Yup.number().isValid(value);
    })
    .required(),
  email: Yup.string().email().required(),
  address: Yup.string().required(),
});
export type SupFormValues = Yup.InferType<typeof SupSchema>;
const init_form_values: SupFormValues = {
  name: "",
  email: "",
  phone: "",
  address: "",
};
type SupplierDialogOptions = {
  supplier: Supplier | undefined;
} & DialogOptions;
export const SupDialog: React.FC<SupplierDialogOptions> = ({
  supplier,
  ...dialog
}) => {
  const handleSubmit = async (value: SupFormValues) => {
    let adjust_supplier;
    if (supplier?._id) {
      adjust_supplier = await SupApi.Update(supplier?._id, value);
    } else {
      adjust_supplier = await SupApi.Create(value);
    }

    if (!adjust_supplier) return;
    dialog.OnDataCallback(adjust_supplier);
    handleOnClose();
  };

  const form = useFormik<SupFormValues>({
    initialValues: supplier
      ? (pick(supplier, Object.keys(init_form_values)) as SupFormValues)
      : init_form_values,
    onSubmit: handleSubmit,
    validationSchema: SupSchema,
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
        <h4 className="f_s_30 f_w_700 primary-color">New Supplier</h4>
      </DialogTitle>
      <DialogContent>
        <form>
          <TextField
            value={form.values.name}
            onChange={form.handleChange}
            name="name"
            autoFocus
            required
            margin="dense"
            label="Name"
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
            {form.errors.name}
          </p>
          <TextField
            value={form.values.email}
            onChange={form.handleChange}
            name="email"
            required
            margin="dense"
            label="Email"
            type="email"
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
            {form.errors.email}
          </p>
          <TextField
            value={form.values.phone}
            onChange={form.handleChange}
            name="phone"
            required
            margin="dense"
            label="Phone"
            type="phone"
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
            {form.errors.phone}
          </p>
          <TextField
            value={form.values.address}
            onChange={form.handleChange}
            name="address"
            required
            margin="dense"
            label="Address"
            type="address"
            fullWidth
            variant="standard"
          />
          <p
            style={{
              color: "red",
              height: "10px",
              fontSize: "12px",
              fontWeight: "bold",
            }}
          >
            {form.errors.address}
          </p>
        </form>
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
          {supplier?._id ? "Update" : "Create"}
        </Button>
        <Button variant="outlined" color="error" onClick={handleOnClose}>
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  );
};
