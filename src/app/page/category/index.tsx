import { useState } from "react";
import { CateDialog } from "./CateDialog";
import { CateTable } from "./CateTable";
import { Title } from "./title";
import { Category } from "../../interface";
import { CateApi } from "../../api";
import { ConfirmDeleteDialog } from "../../components";
import { StatusCodes } from "http-status-codes";
import { useList } from "../../hook/use-list";
import { enqueueSnackbar } from "notistack";

export const CategoryPage = () => {
  const { lists, add, findAndUpdate, find, remove } = useList<Category>({
    initials: [],
    resource_path: "category",
    queryString: "sort=-createdAt",
  });
  const [isOpenCateDialog, setIsOpenCateDialog] = useState<boolean>(false);
  const [isOpenDeleteDialog, setIsOpenDeleteDialog] = useState<boolean>(false);
  const [cateSelected, setCateSelected] = useState<Category>();

  const OnEdit = (category: Category) => {
    setCateSelected(category);
    setIsOpenCateDialog(true);
  };

  const OnActiveChange = (cate_id: string, is_active: boolean) => {
    CateApi.ChangeActive(cate_id, is_active).then((res) => {
      if (res.status == StatusCodes.NOT_FOUND) {
        enqueueSnackbar("Not found category", { variant: "warning" });
        return;
      }

      const cate = find((c) => c._id == cate_id);
      findAndUpdate((c) => c._id == cate_id, {
        ...(cate as Category),
        is_active,
      });
    });
  };

  const DialogCallback = async (adjust_cate: Category) => {
    const is_existed = find((item) => item._id == adjust_cate?._id);
    is_existed
      ? findAndUpdate((item) => item._id == adjust_cate?._id, adjust_cate)
      : add(adjust_cate);
    setCateSelected(undefined);
  };

  const OnDelete = (category: Category | undefined) => {
    setCateSelected(category);
    setIsOpenDeleteDialog(true);
  };

  const OnConfirmDelete = async () => {
    if (!cateSelected?._id) {
      return;
    }

    const can_delete = await CateApi.Delete(cateSelected?._id);
    setCateSelected(undefined);
    setIsOpenDeleteDialog(false);
    if (can_delete) {
      remove((c) => c._id == cateSelected._id);
    }
  };

  return (
    <>
      <Title OpenDialog={() => setIsOpenCateDialog(true)} />
      <CateTable
        objectList={lists}
        OnDelete={OnDelete}
        OnEdit={OnEdit}
        OnActiveChange={OnActiveChange}
      />
      <CateDialog
        cate={cateSelected}
        isOpen={isOpenCateDialog}
        OnClose={() => {
          setCateSelected(undefined);
          setIsOpenCateDialog(false);
        }}
        OnDataCallback={DialogCallback}
      />
      <ConfirmDeleteDialog
        content={cateSelected?.name}
        onClose={() => {
          setIsOpenDeleteDialog(false);
          setCateSelected(undefined);
        }}
        onDelete={OnConfirmDelete}
        isOpen={isOpenDeleteDialog}
      />
    </>
  );
};
