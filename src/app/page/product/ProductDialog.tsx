import {
  DialogActions,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
  Stack,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from "@mui/material";

import { ChangeEvent } from "react";
import { Author, Category, Product } from "../../interface";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCloudArrowUp } from "@fortawesome/free-solid-svg-icons";
import { VisuallyHiddenInput } from "../../style/VisuallyHiddenInput";
import { DialogOptions } from "../../types/dialog.type";
import * as Yup from "yup";
import { useList } from "../../hook/use-list";
import { useImgPreview } from "../../hook/use-img-preview";
import { useFormik } from "formik";
import { ProductApi } from "../../api";
import { enqueueSnackbar } from "notistack";
import { pick } from "lodash";
import { FormError } from "../../components/form-error";
import { Publisher } from "../../interface/publisher";
import { host } from "../../constant";
const PorductSchema = Yup.object({
  name: Yup.string().required(),
  des: Yup.string().optional(),
  sell_price: Yup.number().min(0).required(),
  author_id: Yup.string().required("author is required"),
  category_id: Yup.string().required("category is required"),
  publisher_id: Yup.string().required("publisher is required"),
  publish_date: Yup.string().required(),
});

type ProductFormValues = Yup.InferType<typeof PorductSchema>;

const init_product_form_value: ProductFormValues = {
  name: "",
  des: "",
  sell_price: 0,
  author_id: "",
  category_id: "",
  publisher_id: "",
  publish_date: new Date().toISOString(),
};

type ProductDialogOptions = {
  pro: Product | undefined;
} & DialogOptions;
export const ProductDialog: React.FC<ProductDialogOptions> = ({
  pro,
  ...dialog
}) => {
  const { lists: cateList } = useList<Category>({
    resource_path: "category",
    initials: [],
  });
  const { lists: authorList } = useList<Author>({
    resource_path: "author",
    initials: [],
  });

  const { lists: publisherList } = useList<Publisher>({
    resource_path: "publisher",
    initials: [],
  });
  const [urlPrewView, setPreviewFile, previewFile] = useImgPreview(
    pro ? host.BASE_RESOURCE + pro?.image : ""
  );
  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files ?? [];
    if (selectedFile.length > 0) {
      setPreviewFile(selectedFile[0]);
    }
  };

  const handleSubmit = async (values: ProductFormValues) => {
    let adjust_pro;
    const form_data = new FormData();
    Object.entries(values).forEach(([key, value]) => {
      form_data.append(key, value as string);
    });
    if (pro?._id) {
      if (previewFile) {
        form_data.append("file", previewFile);
      }
      adjust_pro = await ProductApi.Update(pro?._id, form_data);
    } else {
      if (!previewFile) {
        enqueueSnackbar("image is required", { variant: "warning" });
        return;
      }

      form_data.append("file", previewFile);
      adjust_pro = await ProductApi.Create(form_data);
    }

    if (!adjust_pro) return;
    dialog.OnDataCallback(adjust_pro);
    handleOnClose();
  };

  const form = useFormik<ProductFormValues>({
    initialValues: pro
      ? (pick(pro, Object.keys(init_product_form_value)) as Product)
      : init_product_form_value,
    validationSchema: PorductSchema,
    onSubmit: handleSubmit,
    validateOnBlur: false,
    validateOnChange: false,
    enableReinitialize: true,
  });

  const handleOnClose = () => {
    form.resetForm();
    setPreviewFile(undefined);
    dialog.OnClose();
  };

  return (
    <Dialog fullWidth={true} open={dialog.isOpen}>
      <DialogTitle className="primary-color">New Product</DialogTitle>
      <DialogContent>
        <Stack
          direction={"row"}
          sx={{ justifyContent: "space-around" }}
          gap={2}
        >
          <Stack direction={"column"}>
            <TextField
              value={form.values.name}
              onChange={form.handleChange}
              required
              margin="dense"
              name="name"
              label="Name"
              type="text"
              fullWidth
              variant="standard"
            />
            <FormError message={form.errors.name} />
            <TextField
              value={form.values.sell_price}
              onChange={form.handleChange}
              required
              margin="dense"
              name="sell_price"
              label="Sell price"
              type="number"
              fullWidth
              variant="standard"
            />
            <FormError message={form.errors.sell_price} />
            <FormControl variant="standard" sx={{ marginTop: 1 }}>
              <InputLabel>Category</InputLabel>
              <Select
                value={form.values.category_id}
                onChange={form.handleChange}
                name="category_id"
              >
                <MenuItem value="" defaultChecked>
                  -- select category --
                </MenuItem>
                {cateList?.map((cate) => (
                  <MenuItem value={cate._id} key={cate._id}>
                    {cate.name}
                  </MenuItem>
                ))}
              </Select>
              <FormError message={form.errors.category_id} />
            </FormControl>
            <FormControl variant="standard" sx={{ marginTop: 1 }}>
              <InputLabel>Author</InputLabel>
              <Select
                value={form.values.author_id}
                onChange={form.handleChange}
                name="author_id"
              >
                <MenuItem value="">-- select author --</MenuItem>
                {authorList?.map((auth) => (
                  <MenuItem value={auth._id} key={auth._id}>
                    {auth.name}
                  </MenuItem>
                ))}
              </Select>
              <FormError message={form.errors.author_id} />
            </FormControl>
            <FormControl variant="standard" sx={{ marginTop: 1 }}>
              <InputLabel>Publisher</InputLabel>
              <Select
                value={form.values.publisher_id}
                onChange={form.handleChange}
                name="publisher_id"
              >
                <MenuItem value="">-- select publisher --</MenuItem>
                {publisherList?.map((pub) => (
                  <MenuItem value={pub._id} key={pub._id}>
                    {pub.name}
                  </MenuItem>
                ))}
              </Select>
              <FormError message={form.errors.publisher_id} />
            </FormControl>
            <div>
              <TextField
                value={form.values.publish_date.split("T")[0]}
                onChange={form.handleChange}
                required
                margin="dense"
                name="publish_date"
                label="Publish date"
                type="date"
                fullWidth
                variant="standard"
              />
              <FormError message={form.errors.publish_date} />
            </div>
            <div>
              <TextField
                value={form.values.des}
                onChange={form.handleChange}
                multiline
                rows={4}
                margin="dense"
                name="des"
                label="Description"
                type="text"
                fullWidth
                variant="standard"
              />
            </div>
          </Stack>
          <Stack
            direction={"column"}
            gap={3}
            sx={{
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <div>
              {urlPrewView ? (
                <img
                  style={{ width: 250, height: "auto" }}
                  src={urlPrewView}
                  alt="preview"
                />
              ) : (
                <></>
              )}
            </div>
            <div>
              <Button
                component="label"
                role={undefined}
                variant="contained"
                tabIndex={-1}
                startIcon={<FontAwesomeIcon icon={faCloudArrowUp} />}
              >
                Upload files
                <VisuallyHiddenInput
                  type="file"
                  name="file"
                  onChange={handleFileChange}
                />
              </Button>
            </div>
          </Stack>
        </Stack>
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
          {pro?._id ? "Update" : "Create"}
        </Button>
        <Button variant="outlined" color="error" onClick={handleOnClose}>
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  );
};
