import { Pagination, Stack } from "@mui/material";
import { Inventory } from "../../interface";
import { MetaData } from "../../types";
import { FormatDate } from "../../util";
import { faPenToSquare, faTrashCan } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { host } from "../../constant";
import { FormatMoney } from "../../util/format-money";
interface ProductTable {
  items: Inventory[];
  metaData: MetaData | undefined;
  OnPageChange: (page: number) => void;
  OnEdit: (inven: Inventory) => void;
  OnDelete: (inven: Inventory) => void;
}
export const InvenTable: React.FC<ProductTable> = ({
  items,
  metaData,
  OnPageChange,
  OnDelete,
  OnEdit,
}) => {
  return (
    <div className="QA_table">
      <div
        className="table-responsive m-b-30 p-2"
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
              <th scope="col">Code</th>
              <th scope="col">Product</th>
              <th scope="col">Supplier</th>
              <th scope="col">Imported quantity</th>
              <th scope="col">Remaining quantity</th>
              <th scope="col" style={{ whiteSpace: "nowrap" }}>
                Cost price
              </th>
              <th scope="col" style={{ whiteSpace: "nowrap" }}>
                Total cost price
              </th>
              <th scope="col" style={{ whiteSpace: "nowrap" }}>
                Import at
              </th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {items.length > 0 ? (
              items.map((inven, index) => (
                <tr key={inven._id}>
                  <td>{index + 1}</td>
                  <td style={{ whiteSpace: "nowrap" }}>{inven.code}</td>
                  <td style={{ whiteSpace: "nowrap" }}>
                    <Stack
                      direction={"row"}
                      gap={3}
                      justifyContent={"center"}
                      alignItems={"center"}
                    >
                      <img
                        src={host.BASE_RESOURCE + inven.product.image}
                        alt=""
                        style={{ height: "5rem" }}
                      />
                      <p style={{ color: "black", fontWeight: "bold" }}>
                        {inven.product.name}
                      </p>
                    </Stack>
                  </td>
                  <td style={{ whiteSpace: "nowrap" }}>
                    {inven?.supplier.name}
                  </td>
                  <td style={{ whiteSpace: "nowrap" }}>
                    {inven?.imported_quantity}
                  </td>
                  <td style={{ whiteSpace: "nowrap" }}>
                    {inven?.remaining_quantity}
                  </td>
                  <td style={{ whiteSpace: "nowrap" }}>
                    {FormatMoney(inven?.cost_price)}
                  </td>
                  <td style={{ whiteSpace: "nowrap" }}>
                    {FormatMoney(inven?.cost_price * inven.imported_quantity)}
                  </td>
                  <td style={{ whiteSpace: "nowrap" }}>
                    {FormatDate(inven?.imported_at, "-")}
                  </td>
                  <td>
                    <div className="btn-group" role="group">
                      <button
                        type="button"
                        className="btn"
                        onClick={() => OnEdit(inven)}
                      >
                        <FontAwesomeIcon
                          icon={faPenToSquare}
                          style={{ padding: "0 .3rem" }}
                        />
                      </button>
                      <button
                        type="button"
                        className="btn"
                        onClick={() => OnDelete(inven)}
                      >
                        <FontAwesomeIcon
                          icon={faTrashCan}
                          style={{ padding: "0 .3rem" }}
                        />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <></>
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
  );
};
