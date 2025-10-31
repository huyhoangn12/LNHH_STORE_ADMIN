import { useState } from "react";
import { AuthorDialog } from "./AuthorDialog";
import { AuthorTable } from "./AuthorTable";
import { Title } from "./title";
import { Author } from "../../interface";
import { AuthorApi } from "../../api";
import { ConfirmDeleteDialog } from "../../components";
import { enqueueSnackbar } from "notistack";
import { StatusCodes } from "http-status-codes";
import { useList } from "../../hook/use-list";

export const AuthorPage = () => {
  const {
    lists: authorList,
    add: addAuthor,
    findAndUpdate: findAndUpdateAuthor,
    find: findAuthor,
    remove: removeAuthor,
  } = useList<Author>({
    resource_path: "author",
    initials: [],
    queryString: "sort=-createdAt",
  });
  const [isOpenAuthorDialog, setIsOpenAuthorDialog] = useState<boolean>(false);
  const [isOpenDeleteDialog, setIsOpenDeleteDialog] = useState<boolean>(false);
  const [authorSelected, setAuthorSelected] = useState<Author>();

  const OnEdit = (author?: Author) => {
    setAuthorSelected(author);
    setIsOpenAuthorDialog(true);
  };

  const DialogCallback = async (adjust_author: Author) => {
    const is_existed = findAuthor((item) => item._id == adjust_author._id);
    is_existed
      ? findAndUpdateAuthor(
          (item) => item._id == adjust_author._id,
          adjust_author
        )
      : addAuthor(adjust_author);
    setAuthorSelected(undefined);
  };

  const OnDelete = (author: Author | undefined) => {
    setAuthorSelected(author);
    setIsOpenDeleteDialog(true);
  };

  const OnConfirmDelete = async () => {
    if (!authorSelected?._id) {
      return;
    }

    const can_delete = await AuthorApi.Delete(authorSelected?._id);
    setAuthorSelected(undefined);
    setIsOpenDeleteDialog(false);
    if (can_delete) {
      removeAuthor((a) => a._id == authorSelected._id);
    }
  };

  const OnActiveChange = (author_id: string, is_active: boolean) => {
    AuthorApi.ChangeActive(author_id, is_active).then((res) => {
      if (res.status == StatusCodes.NOT_FOUND) {
        enqueueSnackbar("Not found author", { variant: "warning" });
        return;
      }

      const author = findAuthor((a) => a._id == author_id);
      findAndUpdateAuthor((a) => a._id == author_id, {
        ...(author as Author),
        is_active,
      });
    });
  };

  return (
    <>
      <Title OpenDialog={() => setIsOpenAuthorDialog(true)} />
      <AuthorTable
        objectList={authorList}
        OnDelete={OnDelete}
        OnEdit={OnEdit}
        OnActiveChange={OnActiveChange}
      />
      <AuthorDialog
        author={authorSelected}
        isOpen={isOpenAuthorDialog}
        OnClose={() => {
          setIsOpenAuthorDialog(false);
          setAuthorSelected(undefined);
        }}
        OnDataCallback={DialogCallback}
      />
      <ConfirmDeleteDialog
        content={authorSelected?.name}
        onClose={() => {
          setIsOpenDeleteDialog(false);
          setAuthorSelected(undefined);
        }}
        onDelete={OnConfirmDelete}
        isOpen={isOpenDeleteDialog}
      />
    </>
  );
};
