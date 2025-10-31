import { faPenToSquare, faTrashCan } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Author } from "../../interface";
import { TableType } from "../../types";
import { FormatDate } from "../../util";
import { useAuthStore } from "../../store/use-auth.store";
import { Role } from "../../enum/role";

export const AuthorTable: React.FC<TableType<Author | undefined>> = (props) => {
  const identity = useAuthStore((s) => s.identity);
  return (
    <div className="QA_table">
      <div
        className="table-responsive m-b-30 ps-2 pe-2"
        style={{
          textAlign: "center",
          height: "calc(100vh - 16rem)",
          overflowY: "auto",
        }}
      >
        <table
          className="table table-striped alg-content-center"
          style={{
            position: "sticky",
            top: 0,
            backgroundColor: "#fff",
            zIndex: 1,
          }}
        >
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">Name</th>
              <th scope="col">Description</th>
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
                props.objectList.map((author, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{author?.name}</td>
                    <td>{author?.des}</td>
                    <td>{FormatDate(author?.createdAt, "-")}</td>
                    {identity?.role == Role.ADMIN ? (
                      <td>
                        <input
                          type="checkbox"
                          checked={author?.is_active}
                          onChange={(e) =>
                            props?.OnActiveChange &&
                            props?.OnActiveChange(
                              author?._id as string,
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
                            onClick={() => props.OnEdit(author)}
                          >
                            <FontAwesomeIcon
                              icon={faPenToSquare}
                              style={{ padding: "0 .3rem" }}
                            />
                          </button>
                          <button
                            type="button"
                            className="btn"
                            onClick={() => props.OnDelete(author)}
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
                            color: author?.is_active ? "green" : "orange",
                            fontWeight: "bold",
                          }}
                        >
                          {author?.is_active ? "using" : "pending "}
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
  );
};
