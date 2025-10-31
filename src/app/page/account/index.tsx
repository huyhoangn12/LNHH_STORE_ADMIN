import { AccountTable } from "./AccountTable";
import { useList } from "../../hook/use-list";
import { User } from "../../interface/user";
import { useQuery } from "../../hook/use-query";
import { Stack } from "@mui/material";
import { WhiteTextField } from "../../components/white-text-field";
import { useDebounce } from "../../hook/use-debounce";
import { ChangeEvent } from "react";

export const AccountPage = () => {
  const { queryString, updatePage, addFilter, removeFilter } = useQuery({
    filters: [],
    pageQuery: { sort: "-createdAt" },
  });
  const { lists, metaData } = useList<User>({
    initials: [],
    resource_path: "user",
    queryString,
  });

  const OnSearch = useDebounce((e: ChangeEvent<HTMLInputElement>) => {
    const search_value = e.target.value;
    if (search_value == "") {
      removeFilter("phone");
      removeFilter("email");
      removeFilter("full_name");
      return;
    }

    addFilter("phone", "=", `/${search_value}/i`);
    addFilter("email", "=", `/${search_value}/i`);
    addFilter("full_name", "=", `/${search_value}/i`);
  });

  return (
    <>
      <div className="row">
        <div className="col-12">
          <div className="page_title_box d-flex align-items-center justify-content-between">
            <div className="page_title_left">
              <h3 className="f_s_30 f_w_700 text_white">Account</h3>
            </div>
            <Stack direction={"row"} alignItems={"center"} gap={3}>
              <WhiteTextField
                size="small"
                label="search"
                style={{ marginTop: "6px" }}
                onChange={OnSearch}
              />
            </Stack>
          </div>
        </div>
      </div>
      <AccountTable
        items={lists}
        metaData={metaData}
        OnPageChange={updatePage}
      />
    </>
  );
};
