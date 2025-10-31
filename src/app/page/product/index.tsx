import { ChangeEvent, useState } from "react";
import { ProductDialog } from "./ProductDialog";
import { ProductTable } from "./ProductTable";
import { Author, Category, Product } from "../../interface";
import { ConfirmDeleteDialog } from "../../components";
import { ProductApi } from "../../api";
import { useList } from "../../hook/use-list";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
} from "@mui/material";
import { useQuery } from "../../hook/use-query";
import { WhiteSelectBox } from "../../style/white-select-box";
import { Publisher } from "../../interface/publisher";
import { WhiteTextField } from "../../components/white-text-field";
import { useDebounce } from "../../hook/use-debounce";
import { useAuthStore } from "../../store/use-auth.store";

export const ProductPage = () => {
  const identity = useAuthStore((s) => s.identity);
  const { queryString, updatePage, addFilter, removeFilter } = useQuery({
    filters: [
      { key: "seller_id", operator: "=", value: identity?.user_id as string },
    ],
    pageQuery: { sort: "-createdAt" },
  });
  const { lists, metaData, remove, add, find, findAndUpdate } =
    useList<Product>({
      resource_path: "product",
      initials: [],
      queryString,
    });
  const [isOpenProDialog, setIsOpenProDialog] = useState<boolean>(false);
  const [isOpenDeleteDialog, setIsOpenDeleteDialog] = useState<boolean>(false);
  const [proSelected, setProSelected] = useState<Product>();

  const OnEdit = (pro: Product | undefined) => {
    setProSelected(pro);
    setIsOpenProDialog(true);
  };

  const OnDelete = (Product: Product | undefined) => {
    setProSelected(Product);
    setIsOpenDeleteDialog(true);
  };

  const OnConfirmDelete = async () => {
    if (!proSelected?._id) {
      return;
    }

    const can_delete = await ProductApi.Delete(proSelected?._id);
    setProSelected(undefined);
    setIsOpenDeleteDialog(false);
    if (can_delete) {
      remove((item) => item._id == proSelected._id);
    }
  };

  const OnProCallback = (product: Product) => {
    const is_existed = find((item) => item._id == product._id);
    is_existed
      ? findAndUpdate((item) => item._id == product._id, product)
      : add(product);
  };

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

  const OnSearch = useDebounce((e: ChangeEvent<HTMLInputElement>) => {
    const prodcut_name = e.target.value;
    if (prodcut_name == "") {
      removeFilter("product_name");
    } else {
      addFilter("product_name", "=", `/${prodcut_name}/i`);
    }
  });

  return (
    <>
      <div className="row">
        <div className="col-12">
          <div className="page_title_box d-flex align-items-center justify-content-between">
            <div className="page_title_left">
              <h3 className="f_s_30 f_w_700 text_white">Product</h3>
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
                <InputLabel>Category</InputLabel>
                <Select
                  label="Category"
                  defaultValue={"all"}
                  onChange={(e) =>
                    addFilter("category_id", "=", e.target.value)
                  }
                >
                  <MenuItem value={"all"} selected>
                    All
                  </MenuItem>
                  {cateList?.map((cate) => (
                    <MenuItem value={cate._id} key={cate._id}>
                      {cate.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <FormControl
                size="small"
                variant="outlined"
                sx={WhiteSelectBox}
                style={{ width: "10rem" }}
              >
                <InputLabel>Author</InputLabel>
                <Select
                  label="Author"
                  defaultValue={"all"}
                  onChange={(e) => addFilter("author_id", "=", e.target.value)}
                >
                  <MenuItem value={"all"} selected>
                    All
                  </MenuItem>
                  {authorList?.map((author) => (
                    <MenuItem value={author._id} key={author._id}>
                      {author.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl
                size="small"
                variant="outlined"
                sx={WhiteSelectBox}
                style={{ width: "10rem" }}
              >
                <InputLabel>Publisher</InputLabel>
                <Select
                  label="Publisher"
                  defaultValue={"all"}
                  onChange={(e) =>
                    addFilter("publisher_id", "=", e.target.value)
                  }
                >
                  <MenuItem value={"all"} selected>
                    All
                  </MenuItem>
                  {publisherList?.map((pub) => (
                    <MenuItem value={pub._id} key={pub._id}>
                      {pub.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <span
                className="green_btn hover-pointer"
                onClick={() => setIsOpenProDialog(true)}
              >
                <FontAwesomeIcon icon={faPlus} className="me-2" />
                New
              </span>
            </Stack>
          </div>
        </div>
      </div>
      <ProductTable
        metaData={metaData}
        OnPageChange={(page) => updatePage(page)}
        items={lists}
        OnDelete={OnDelete}
        OnEdit={OnEdit}
      />
      <ProductDialog
        pro={proSelected}
        isOpen={isOpenProDialog}
        OnClose={() => {
          setProSelected(undefined);
          setIsOpenProDialog(false);
        }}
        OnDataCallback={OnProCallback}
      />
      <ConfirmDeleteDialog
        content={proSelected?.name}
        onClose={() => {
          setProSelected(undefined);
          setIsOpenDeleteDialog(false);
        }}
        onDelete={OnConfirmDelete}
        isOpen={isOpenDeleteDialog}
      />
    </>
  );
};
