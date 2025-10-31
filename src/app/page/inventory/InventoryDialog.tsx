import {
  DialogActions,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Stack,
  InputAdornment,
} from "@mui/material";

import { DialogOptions } from "../../types/dialog.type";
import * as Yup from "yup";
import { useFormik } from "formik";
import { useList } from "../../hook/use-list";
import { Supplier } from "../../interface/supplier";
import { Inventory, Product } from "../../interface";
import { host } from "../../constant";
import { useAuthStore } from "../../store/use-auth.store";
import { InventoryAPI } from "../../api/inventory.api";
import { cloneDeep, pick } from "lodash";
import { ProductApi } from "../../api";
const InventorySchema = Yup.object({
  product_id: Yup.string().required("Product is required"),
  supplier_id: Yup.string().required("Supplier is required"),
  cost_price: Yup.number().min(0).required(),
  imported_at: Yup.string().required(),
  imported_quantity: Yup.number()
    .test(
      "adjust-test",
      "The quantity is invalid as it leads to negative stock",
      function (value) {
        if (!value) return true;
        const { imported_quantity } = this.parent;
        const adjust = imported_quantity - value;
        return adjust >= 0;
      }
    )
    .required(),
});

type InventoryFormValues = Yup.InferType<typeof InventorySchema>;

const init_inven_form_value: InventoryFormValues = {
  product_id: "",
  supplier_id: "",
  imported_quantity: 1,
  cost_price: 0,
  imported_at: new Date().toISOString(),
};

type InventoryDialogOptions = {
  inven: Inventory | undefined;
} & DialogOptions;
export const InventoryDialog: React.FC<InventoryDialogOptions> = ({
  inven,
  ...dialog
}: InventoryDialogOptions) => {
  const identity = useAuthStore((s) => s.identity);
  const { lists: suppierList } = useList<Supplier>({
    resource_path: "supplier",
    initials: [],
    queryString: "",
  });

  const { lists: productList, findAndUpdate: findAndUpdatePro } =
    useList<Product>({
      resource_path: "product",
      initials: [],
      queryString: `seller_id=${identity?.user_id}&sort=-createdAt`,
    });

  const handleSubmit = async (value: InventoryFormValues) => {
    let inven_adjust;
    if (inven?._id) {
      inven_adjust = await InventoryAPI.update(inven._id, value);
    } else {
      inven_adjust = await InventoryAPI.create(value);
    }

    if (!inven_adjust) return;
    dialog.OnDataCallback(inven_adjust);
    handleOnClose();
    const update_product = await ProductApi.Detail(form.values.product_id);
    if (!update_product) return;
    findAndUpdatePro((item) => item._id == update_product?._id, update_product);
  };

  const getInitValue = () => {
    if (inven?._id) {
      const inven_clone = cloneDeep(inven);
      inven_clone.imported_quantity = 0;
      return pick(inven_clone, Object.keys(init_inven_form_value)) as Inventory;
    }
    return init_inven_form_value;
  };

  const form = useFormik({
    initialValues: getInitValue(),
    onSubmit: handleSubmit,
    validateOnChange: false,
    validateOnBlur: false,
    validationSchema: InventorySchema,
    enableReinitialize: true,
  });

  const handleOnClose = () => {
    dialog.OnClose();
    form.resetForm();
  };

  const selectedProQuantity = () => {
    const pro = productList.find((p) => p._id == form.values.product_id);
    if (pro) {
      return `${pro.stock_quantity}`;
    }
    return `0`;
  };

  const getAdjustedQuantity = () => {
    const adjust = +selectedProQuantity() + form.values.imported_quantity;
    if (adjust == +selectedProQuantity()) return "";

    if (adjust > +selectedProQuantity()) {
      return `increase to ${adjust}`;
    } else {
      return `decrease to ${adjust}`;
    }
  };

  return (
    <Dialog fullWidth={true} open={dialog.isOpen} keepMounted={false}>
      <DialogTitle className="primary-color">Import inventory</DialogTitle>
      <DialogContent>
        <form>
          <Stack gap={2}>
            <FormControl
              variant="standard"
              sx={{ marginTop: 1 }}
              fullWidth
              disabled={!!inven?._id}
            >
              <InputLabel>Product</InputLabel>
              <Select
                value={form?.values.product_id}
                onChange={form.handleChange}
                name="product_id"
              >
                <MenuItem value="">-- Select product --</MenuItem>
                {productList?.map((pro) => (
                  <MenuItem value={pro._id} key={pro._id} defaultChecked>
                    <Stack direction={"row"} gap={3}>
                      <img
                        src={host.BASE_RESOURCE + pro.image}
                        alt=""
                        style={{ width: "4rem", height: "5rem" }}
                      />
                      <p style={{ fontWeight: "bold", color: "black" }}>
                        {pro.name}
                      </p>
                    </Stack>
                  </MenuItem>
                ))}
              </Select>
              <p
                style={{
                  color: "red",
                  height: "10px",
                  fontSize: "12px",
                  fontWeight: "bold",
                }}
              >
                {form.errors.product_id}
              </p>
            </FormControl>
            <FormControl variant="standard" sx={{ marginTop: 1 }} fullWidth>
              <InputLabel>Supplier</InputLabel>
              <Select
                value={form.values.supplier_id}
                onChange={form.handleChange}
                name="supplier_id"
              >
                <MenuItem value="" defaultChecked>
                  -- Select supplier --
                </MenuItem>
                {suppierList?.map((sup) => (
                  <MenuItem value={sup._id} key={sup._id}>
                    {sup.name}
                  </MenuItem>
                ))}
              </Select>
              <p
                style={{
                  color: "red",
                  height: "10px",
                  fontSize: "12px",
                  fontWeight: "bold",
                }}
              >
                {form.errors.supplier_id}
              </p>
            </FormControl>
            {inven?._id && (
              <TextField
                value={selectedProQuantity()}
                margin="dense"
                label="Current quantity"
                type="number"
                fullWidth
                variant="standard"
                style={{ cursor: "none" }}
                slotProps={{
                  input: {
                    readOnly: true,
                    endAdornment: (
                      <InputAdornment position="end">
                        <span style={{ color: "#888", fontSize: "0.8rem" }}>
                          {getAdjustedQuantity()}
                        </span>
                      </InputAdornment>
                    ),
                  },
                }}
              />
            )}
            <div>
              <TextField
                value={form.values.imported_quantity}
                onChange={form.handleChange}
                name="imported_quantity"
                autoFocus
                required
                margin="dense"
                label={inven?._id ? "Adjustment quantity" : "Quantity"}
                type="number"
                fullWidth
                variant="standard"
                slotProps={
                  inven?._id
                    ? {
                        input: {
                          endAdornment: (
                            <InputAdornment position="end">
                              <span
                                style={{ color: "#888", fontSize: "0.8rem" }}
                              >
                                Eg. +10 -10
                              </span>
                            </InputAdornment>
                          ),
                        },
                      }
                    : {}
                }
              />
              <p
                style={{
                  color: "red",
                  height: "10px",
                  fontSize: "12px",
                  fontWeight: "bold",
                }}
              >
                {form.errors.imported_quantity}
              </p>
            </div>
            <div>
              <TextField
                value={form.values.cost_price}
                onChange={form.handleChange}
                name="cost_price"
                autoFocus
                required
                margin="dense"
                label="Cost price"
                type="number"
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
                {form.errors.cost_price}
              </p>
            </div>
            <div>
              <TextField
                value={form.values.imported_at.split("T")[0]}
                onChange={form.handleChange}
                name="imported_at"
                autoFocus
                required
                margin="dense"
                label="Date"
                type="date"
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
                {form.errors.imported_at}
              </p>
            </div>
          </Stack>
        </form>
      </DialogContent>
      <DialogActions>
        <Button
          loading={form.isSubmitting}
          loadingPosition="start"
          variant="contained"
          color="success"
          type="submit"
          onClick={form.submitForm}
        >
          {inven?._id ? "Update" : "Create"}
        </Button>
        <Button variant="outlined" color="error" onClick={handleOnClose}>
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  );
};
