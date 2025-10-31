import { faPenToSquare, faTrashCan } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Category } from "../../interface";
import { FormatDate } from "../../util";
import { TableType } from "../../types";
import { useAuthStore } from "../../store/use-auth.store";
import { Role } from "../../enum/role";
export const CateTable: React.FC<TableType<Category>> = (props) => {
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
                <th scope="col">#</th>
                <th scope="col">Name</th>
                <th scope="col">Create date</th>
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
                  props.objectList.map((cate, index) => (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>{cate?.name}</td>
                      <td>{FormatDate(cate?.createdAt, "-")}</td>
                      {identity?.role == Role.ADMIN ? (
                        <td>
                          <input
                            type="checkbox"
                            checked={cate.is_active}
                            onChange={(e) =>
                              props?.OnActiveChange &&
                              props?.OnActiveChange(
                                cate._id as string,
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
                              className="btn "
                              onClick={() => props.OnEdit(cate as Category)}
                            >
                              <FontAwesomeIcon
                                icon={faPenToSquare}
                                style={{ padding: "0 .3rem" }}
                              />
                            </button>
                            <button
                              type="button"
                              className="btn "
                              onClick={() => props.OnDelete(cate)}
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
                              color: cate?.is_active ? "green" : "orange",
                              fontWeight: "bold",
                            }}
                          >
                            {cate?.is_active ? "using" : "pending "}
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
