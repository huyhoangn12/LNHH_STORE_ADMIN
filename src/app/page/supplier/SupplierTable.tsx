import { faPenToSquare, faTrashCan } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { FormatDate } from "../../util";
import { TableType } from "../../types";
import { useAuthStore } from "../../store/use-auth.store";
import { Role } from "../../enum/role";
import { Supplier } from "../../interface/supplier";
export const SupplierTable: React.FC<TableType<Supplier>> = (props) => {
  const identity = useAuthStore((s) => s.identity);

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
                <th scope="col" style={{ whiteSpace: "nowrap" }}>
                  #
                </th>
                <th scope="col" style={{ whiteSpace: "nowrap" }}>
                  Name
                </th>
                <th scope="col" style={{ whiteSpace: "nowrap" }}>
                  Phone
                </th>
                <th scope="col">email</th>
                <th scope="col">address</th>
                <th scope="col" style={{ whiteSpace: "nowrap" }}>
                  Created date
                </th>
                {identity?.role == Role.ADMIN ? (
                  <th scope="col">Active</th>
                ) : (
                  <></>
                )}
                {identity?.role == Role.ADMIN ? (
                  <th scope="col">Action</th>
                ) : (
                  <th scope="col">Status</th>
                )}
              </tr>
            </thead>

            {props.isLoading ? (
              <></>
            ) : (
              <tbody>
                {props.objectList.length > 0 ? (
                  props.objectList.map((sup, index) => (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td style={{ whiteSpace: "nowrap" }}>{sup?.name}</td>
                      <td style={{ whiteSpace: "nowrap" }}>{sup?.email}</td>
                      <td style={{ whiteSpace: "nowrap" }}>{sup?.phone}</td>
                      <td>{sup?.address}</td>
                      <td style={{ whiteSpace: "nowrap" }}>
                        {FormatDate(sup?.createdAt, "-")}
                      </td>
                      {identity?.role == Role.ADMIN ? (
                        <td>
                          <input
                            type="checkbox"
                            checked={sup.is_active}
                            onChange={(e) =>
                              props?.OnActiveChange &&
                              props?.OnActiveChange(
                                sup._id as string,
                                e.target.checked
                              )
                            }
                          />
                        </td>
                      ) : (
                        <></>
                      )}
                      <td>
                        {identity?.role == Role.ADMIN ? (
                          <div className="btn-group" role="group">
                            <button
                              type="button"
                              className="btn"
                              onClick={() => props.OnEdit(sup)}
                            >
                              <FontAwesomeIcon
                                icon={faPenToSquare}
                                style={{ padding: "0 .3rem" }}
                              />
                            </button>
                            <button
                              type="button"
                              className="btn"
                              onClick={() => props.OnDelete(sup)}
                            >
                              <FontAwesomeIcon
                                icon={faTrashCan}
                                style={{ padding: "0 .3rem" }}
                              />
                            </button>
                          </div>
                        ) : (
                          <p
                            style={{
                              color: sup?.is_active ? "green" : "orange",
                              fontWeight: "bold",
                            }}
                          >
                            {sup?.is_active ? "using" : "pending "}
                          </p>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <></>
                )}
              </tbody>
            )}
          </table>
        </div>
      </div>
    </>
  );
};
