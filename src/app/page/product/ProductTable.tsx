import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Product } from "../../interface";
import { MetaData } from "../../types";
import { faPenToSquare, faTrashCan } from "@fortawesome/free-solid-svg-icons";
import { host } from "../../constant";
import { FormatDate } from "../../util";
import ReadMoreText from "../../components/read-more-text";
import { Pagination } from "@mui/material";
import { FormatMoney } from "../../util/format-money";

interface ProductTable {
  items: Product[];
  metaData: MetaData | undefined;
  OnPageChange: (page: number) => void;
  OnEdit: (pro: Product) => void;
  OnDelete: (pro: Product) => void;
}
export const ProductTable: React.FC<ProductTable> = ({
  items,
  metaData,
  OnPageChange,
  OnEdit,
  OnDelete,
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
                <th scope="col">Name</th>
                <th scope="col">Image</th>
                <th scope="col">Author</th>
                <th scope="col">Category</th>
                <th scope="col">Publisher</th>
                <th scope="col">Stock</th>
                <th scope="col" style={{ whiteSpace: "nowrap" }}>
                  Sell price
                </th>
                <th scope="col">Description</th>
                <th scope="col" style={{ whiteSpace: "nowrap" }}>
                  Create date
                </th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {items.length > 0 ? (
                items.map((pro, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td style={{ whiteSpace: "nowrap" }}>{pro?.name}</td>
                    <td>
                      <img
                        src={host.BASE_RESOURCE + pro.image}
                        alt=""
                        style={{ width: "50px" }}
                      />
                    </td>

                    <td style={{ whiteSpace: "nowrap" }}>{pro?.author.name}</td>
                    <td style={{ whiteSpace: "nowrap" }}>
                      {pro?.category.name}
                    </td>
                    <td style={{ whiteSpace: "nowrap" }}>
                      {pro?.publisher.name}
                    </td>
                    <td>{pro?.stock_quantity.toString()}</td>
                    <td>{FormatMoney(pro?.sell_price)}</td>
                    <td
                      style={{
                        minWidth: 200,
                        maxWidth: 200,
                        wordBreak: "break-word",
                        whiteSpace: "normal",
                      }}
                    >
                      <ReadMoreText text={pro.des} maxChars={50} />
                    </td>
                    <td>{FormatDate(pro?.createdAt, "-")}</td>
                    <td>
                      <div className="btn-group" role="group">
                        <button
                          type="button"
                          className="btn"
                          onClick={() => OnEdit(pro)}
                        >
                          <FontAwesomeIcon
                            icon={faPenToSquare}
                            style={{ padding: "0 .3rem" }}
                          />
                        </button>
                        <button
                          type="button"
                          className="btn"
                          onClick={() => OnDelete(pro)}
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
                <tr>
                  <td colSpan={11}>No data available</td>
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
