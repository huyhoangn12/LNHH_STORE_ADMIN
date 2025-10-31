import {
  DialogActions,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
} from "@mui/material";
import { Category } from "../../interface";
import * as Yup from "yup";
import { DialogOptions } from "../../types/dialog.type";
import { useFormik } from "formik";
import { CateApi } from "../../api";
import { pick } from "lodash";

const CateSchema = Yup.object({
  name: Yup.string().required(),
});

type CateFormValues = Yup.InferType<typeof CateSchema>;
const init_cate_form: CateFormValues = {
  name: "",
};

type CateDialogOptions = {
  cate: Category | undefined;
} & DialogOptions;

export const CateDialog: React.FC<CateDialogOptions> = ({
  cate,
  ...dialog
}) => {
  const handleSubmit = async (value: CateFormValues) => {
    let adjust_cate;
    if (cate?._id) {
      adjust_cate = await CateApi.Update(cate._id, value);
    } else {
      adjust_cate = await CateApi.Create(value);
    }

    if (!adjust_cate) return;
    dialog.OnDataCallback(adjust_cate);
    handleOnClose();
  };

  const form = useFormik<CateFormValues>({
    initialValues: cate
      ? (pick(cate, Object.keys(init_cate_form)) as CateFormValues)
      : init_cate_form,
    validateOnChange: true,
    validationSchema: CateSchema,
    onSubmit: handleSubmit,
    enableReinitialize: true,
  });

  const handleOnClose = () => {
    form.resetForm();
    dialog.OnClose();
  };
  return (
    <Dialog fullWidth={true} open={dialog.isOpen}>
      <DialogTitle>
        <h4 className="f_s_30 f_w_700 primary-color">New Category</h4>
      </DialogTitle>
      <DialogContent>
        <form>
          <TextField
            value={form.values.name}
            onChange={form.handleChange}
            autoFocus
            required
            margin="dense"
            name="name"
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
            }}
          >
            {form.errors.name}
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
          {cate?._id ? "Update" : "Create"}
        </Button>
        <Button variant="outlined" color="error" onClick={handleOnClose}>
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  );
};
