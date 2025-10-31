import { useState } from "react";
import { PubDialog } from "./PublisherDialog";
import { PubTable } from "./PublisherTable";
import { Title } from "./title";
import { ConfirmDeleteDialog } from "../../components";
import { useList } from "../../hook/use-list";
import { Publisher } from "../../interface/publisher";
import { PublisherAPI } from "../../api/publisher.api";
import { MyStatusCode } from "../../enum/my-status-code";

export const PublisherPage = () => {
  const { lists, add, findAndUpdate, find, remove } = useList<Publisher>({
    resource_path: "publisher",
    initials: [],
  });
  const [isOpenDialog, setIsOpenDialog] = useState<boolean>(false);
  const [isOpenDeleteDialog, setIsOpenDeleteDialog] = useState<boolean>(false);
  const [selected, setSelected] = useState<Publisher>();

  const OnEdit = (pub: Publisher | undefined) => {
    setSelected(pub);
    setIsOpenDialog(true);
  };

  const OnActiveChange = (pub_id: string, is_active: boolean) => {
    PublisherAPI.ChangeActive(pub_id, is_active).then((res) => {
      if (res.status == MyStatusCode.UPDATED) {
        const pub = find((c) => c._id == pub_id);
        findAndUpdate((c) => c._id == pub_id, {
          ...(pub as Publisher),
          is_active,
        });
      }
    });
  };

  const DialogCallback = async (adjust_pub: Publisher) => {
    const is_existed = find((item) => item._id == adjust_pub?._id);
    is_existed
      ? findAndUpdate((item) => item._id == adjust_pub._id, adjust_pub)
      : add(adjust_pub);
    setSelected(undefined);
  };

  const OnDelete = (pub: Publisher | undefined) => {
    setSelected(pub);
    setIsOpenDeleteDialog(true);
  };

  const OnConfirmDelete = async () => {
    if (!selected?._id) {
      return;
    }

    const can_delete = await PublisherAPI.Delete(selected?._id);
    setSelected(undefined);
    setIsOpenDeleteDialog(false);
    if (can_delete) {
      remove((p) => p._id == selected._id);
    }
  };

  return (
    <>
      <Title OpenDialog={() => setIsOpenDialog(true)} />
      <PubTable
        objectList={lists}
        OnDelete={OnDelete}
        OnEdit={OnEdit}
        OnActiveChange={OnActiveChange}
      />
      <PubDialog
        publisher={selected}
        isOpen={isOpenDialog}
        OnClose={() => {
          setSelected(undefined);
          setIsOpenDialog(false);
        }}
        OnDataCallback={DialogCallback}
      />
      <ConfirmDeleteDialog
        content={selected?.name}
        onClose={() => {
          setIsOpenDeleteDialog(false);
          setSelected(undefined);
        }}
        onDelete={OnConfirmDelete}
        isOpen={isOpenDeleteDialog}
      />
    </>
  );
};
