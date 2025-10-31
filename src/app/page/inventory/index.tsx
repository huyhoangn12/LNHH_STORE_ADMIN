import { ChangeEvent, useState } from "react";
import { InventoryDialog } from "./InventoryDialog";
import { InvenTable } from "./InventoryTable";
import { Inventory } from "../../interface";
import { ConfirmDeleteDialog } from "../../components";
import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
} from "@mui/material";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { useList } from "../../hook/use-list";
import { InventoryAPI } from "../../api/inventory.api";
import { WhiteSelectBox } from "../../style/white-select-box";
import { Supplier } from "../../interface/supplier";
import { useQuery } from "../../hook/use-query";
import { WhiteTextField } from "../../components/white-text-field";
import { useDebounce } from "../../hook/use-debounce";

export const InventoryPage = () => {
  const [isOpenDialog, setIsOpenDialog] = useState<boolean>(false);
  const [isOpenDeleteDialog, setIsOpenDeleteDialog] = useState<boolean>(false);
  const [selected, setSelected] = useState<Inventory | undefined>();
  const { queryString, addFilter, updatePage, removeFilter } = useQuery({
    filters: [],
    pageQuery: { sort: "-createdAt" },
  });
  const { lists, remove, find, findAndUpdate, add, metaData } =
    useList<Inventory>({
      initials: [],
      resource_path: "inventory",
      queryString,
    });

  const { lists: supList } = useList<Supplier>({
    initials: [],
    resource_path: "supplier",
    queryString: "sort=-createdAt",
  });

  const OnEdit = (inv: Inventory) => {
    setSelected(inv);
    setIsOpenDialog(true);
  };

  const OnDelete = (inven: Inventory) => {
    setSelected(inven);
    setIsOpenDeleteDialog(true);
  };

  const OnConfirmDelete = async () => {
    if (!selected?._id) {
      return;
    }

    const can_delete = await InventoryAPI.delete(selected?._id);
    setSelected(undefined);
    setIsOpenDeleteDialog(false);
    if (can_delete) {
      remove((item) => item._id == selected._id);
    }
  };

  const OnInvenDataCallback = (inven: Inventory) => {
    const is_existed = find((item) => item._id == inven._id);
    is_existed
      ? findAndUpdate((item) => item._id == inven._id, inven)
      : add(inven);
  };

  const OnSearch = useDebounce((e: ChangeEvent<HTMLInputElement>) => {
    const code = e.target.value;
    if (code == "") {
      removeFilter("code");
    } else {
      addFilter("code", "=", code);
    }
  });

  return (
    <>
      <div className="row">
        <div className="col-12">
          <div className="page_title_box d-flex align-items-center justify-content-between">
            <div className="page_title_left">
              <h3 className="f_s_30 f_w_700 text_white">Inventory</h3>
            </div>
            <Stack direction={"row"} gap={3}>
              <WhiteTextField
                size="small"
                label="search"
                style={{ marginTop: "6px" }}
                onChange={OnSearch}
              />
              <FormControl
                size="small"
                variant="outlined"
                sx={WhiteSelectBox}
                style={{ width: "10rem" }}
              >
                <InputLabel>Supplier</InputLabel>
                <Select
                  label="Supplier"
                  defaultValue={"all"}
                  onChange={(e) =>
                    addFilter("supplier_id", "=", e.target.value)
                  }
                >
                  <MenuItem value={"all"} selected>
                    All
                  </MenuItem>
                  {supList?.map((sup) => (
                    <MenuItem value={sup._id} key={sup._id}>
                      {sup.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <span
                className="green_btn hover-pointer"
                onClick={() => setIsOpenDialog(true)}
              >
                <FontAwesomeIcon icon={faPlus} className="me-2" />
                New
              </span>
            </Stack>
          </div>
        </div>
      </div>
      <InvenTable
        items={lists}
        metaData={metaData}
        OnDelete={OnDelete}
        OnEdit={OnEdit}
        OnPageChange={(page) => updatePage(page)}
      />
      <InventoryDialog
        inven={selected}
        isOpen={isOpenDialog}
        OnClose={() => {
          setSelected(undefined);
          setIsOpenDialog(false);
        }}
        OnDataCallback={OnInvenDataCallback}
      />
      <ConfirmDeleteDialog
        content={selected?.code}
        onClose={() => {
          setSelected(undefined);
          setIsOpenDeleteDialog(false);
        }}
        onDelete={OnConfirmDelete}
        isOpen={isOpenDeleteDialog}
      />
    </>
  );
};
