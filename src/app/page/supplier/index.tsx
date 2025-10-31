import { useState } from "react";
import { SupDialog } from "./SupplierDialog";
import { SupplierTable } from "./SupplierTable";
import { Title } from "./title";
import { ConfirmDeleteDialog } from "../../components";
import { useList } from "../../hook/use-list";
import { SupApi } from "../../api/supplier.api";
import { Supplier } from "../../interface/supplier";
import { MyStatusCode } from "../../enum/my-status-code";

export const SupplierPage = () => {
  const {
    lists: supList,
    add: addSup,
    findAndUpdate: findAndUpdateSup,
    find: findSup,
    remove: removeSup,
  } = useList<Supplier>({
    resource_path: "supplier",
    initials: [],
    queryString: "sort=-createdAt",
  });
  const [isOpenSupDialog, setIsOpenSupDialog] = useState<boolean>(false);
  const [isOpenDeleteDialog, setIsOpenDeleteDialog] = useState<boolean>(false);
  const [supSelected, setSupSelected] = useState<Supplier>();

  const OnEdit = (sup: Supplier | undefined) => {
    setSupSelected(sup);
    setIsOpenSupDialog(true);
  };

  const OnActiveChange = (sup_id: string, is_active: boolean) => {
    SupApi.ChangeActive(sup_id, is_active).then((res) => {
      if (res.status == MyStatusCode.UPDATED) {
        const sup = findSup((c) => c._id == sup_id);
        findAndUpdateSup((c) => c._id == sup_id, {
          ...(sup as Supplier),
          is_active,
        });
      }
    });
  };

  const DialogCallback = async (adjust_sup: Supplier) => {
    const is_existed = findSup((item) => item._id == adjust_sup?._id);
    is_existed
      ? findAndUpdateSup((item) => item._id == adjust_sup._id, adjust_sup)
      : addSup(adjust_sup);
    setSupSelected(undefined);
  };

  const OnDelete = (sup: Supplier | undefined) => {
    setSupSelected(sup);
    setIsOpenDeleteDialog(true);
  };

  const OnConfirmDelete = async () => {
    if (!supSelected?._id) {
      return;
    }

    const can_delete = await SupApi.Delete(supSelected?._id);
    setSupSelected(undefined);
    setIsOpenDeleteDialog(false);
    if (can_delete) {
      removeSup((c) => c._id == supSelected._id);
    }
  };

  return (
    <>
      <Title OpenDialog={() => setIsOpenSupDialog(true)} />
      <SupplierTable
        objectList={supList}
        OnDelete={OnDelete}
        OnEdit={OnEdit}
        OnActiveChange={OnActiveChange}
      />
      <SupDialog
        supplier={supSelected}
        isOpen={isOpenSupDialog}
        OnClose={() => {
          setSupSelected(undefined);
          setIsOpenSupDialog(false);
        }}
        OnDataCallback={DialogCallback}
      />
      <ConfirmDeleteDialog
        content={supSelected?.name}
        onClose={() => {
          setIsOpenDeleteDialog(false);
          setSupSelected(undefined);
        }}
        onDelete={OnConfirmDelete}
        isOpen={isOpenDeleteDialog}
      />
    </>
  );
};
