import {
  DialogActions,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
} from "@mui/material";
import { Author } from "../../interface";
import { useFormik } from "formik";
import * as Yup from "yup";
import { DialogOptions } from "../../types/dialog.type";
import { AuthorApi } from "../../api";
import { pick } from "lodash";

const AuthorSchema = Yup.object({
  name: Yup.string().required(),
  des: Yup.string().optional(),
});

type AuthorFormValues = Yup.InferType<typeof AuthorSchema>;
const init_author_form: AuthorFormValues = {
  name: "",
  des: "",
};

type AuthorDialogOptions = {
  author: Author | undefined;
} & DialogOptions;
export const AuthorDialog: React.FC<AuthorDialogOptions> = ({
  author,
  ...dialog
}) => {
  const handleSubmit = async (value: AuthorFormValues) => {
    let adjust_author;
    if (author?._id) {
      adjust_author = await AuthorApi.Update(author._id as string, value);
    } else {
      adjust_author = await AuthorApi.Create(value);
    }

    if (!adjust_author) return;
    dialog.OnDataCallback(adjust_author);
    handleOnClose();
  };
  const form = useFormik<AuthorFormValues>({
    initialValues: author
      ? (pick(author, Object.keys(init_author_form)) as AuthorFormValues)
      : init_author_form,
    onSubmit: handleSubmit,
    validateOnChange: true,
    validationSchema: AuthorSchema,
    enableReinitialize: true,
  });
  const handleOnClose = () => {
    form.resetForm();
    dialog.OnClose();
  };
  return (
    <Dialog fullWidth={true} open={dialog.isOpen}>
      <DialogTitle>
        <h4 className="f_s_30 f_w_700 primary-color">New Author</h4>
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
          <TextField
            value={form.values.des}
            onChange={form.handleChange}
            required
            margin="dense"
            name="des"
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
            }}
          >
            {form.errors.des}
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
          {author?._id ? "Update" : "Create"}
        </Button>
        <Button variant="outlined" color="error" onClick={handleOnClose}>
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  );
};
