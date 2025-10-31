import { FormatDate } from "../../util";
import { User } from "../../interface/user";
import { host } from "../../constant";
import { Pagination } from "@mui/material";
import { MetaData } from "../../types";

interface AccountTable {
  items: User[];
  metaData: MetaData | undefined;
  OnPageChange: (page: number) => void;
}
export const AccountTable: React.FC<AccountTable> = ({
  items,
  metaData,
  OnPageChange,
}) => {
  return (
    <>
      <div className="QA_table">
        <div
          className="table-responsive m-b-30 ps-2 pe-2"
          style={{
            textAlign: "center",
            height: "calc(100vh - 16rem)",
            overflowY: "auto",
          }}
        >
          <table className="table table-striped alg-content-center">
            <thead
              style={{
                position: "sticky",
                top: 0,
                backgroundColor: "#fff",
                zIndex: 1,
              }}
            >
              <tr>
                <th scope="col">#</th>
                <th scope="col">Full name</th>
                <th scope="col">Avatar</th>
                <th scope="col">Email</th>
                <th scope="col">Phone</th>
                <th scope="col">Address</th>
                <th scope="col">Create date</th>
              </tr>
            </thead>
            <tbody>
              {items?.length > 0 ? (
                items.map((user, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{user?.full_name}</td>
                    <td>
                      <img
                        src={host.BASE_RESOURCE + user.avatar}
                        style={{
                          width: "50px",
                          height: "50px",
                          objectFit: "cover",
                        }}
                      />
                    </td>
                    <td>{user?.email}</td>
                    <td>{user?.phone}</td>
                    <td>{user?.address}</td>
                    <td>{FormatDate(user?.createdAt, "-")}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8}>No data available</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <Pagination
          count={metaData?.page_size}
          variant="outlined"
          shape="rounded"
          color="primary"
          onChange={(_, page: number) => OnPageChange(page)}
          style={{
            marginTop: "10px",
            display: "flex",
            justifyContent: "center",
          }}
        />
      </div>
    </>
  );
};
