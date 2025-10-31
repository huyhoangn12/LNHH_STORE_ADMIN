import { NavLink } from "react-router-dom";

export const ForbiddenPage = () => {
  return (
    <div
      style={{
        alignItems: "center",
        display: "flex",
        flexDirection: "column",
        justifyItems: "center",
      }}
    >
      <h1 style={{ fontSize: "15vmin" }}>Forbidden!</h1>
      <h2 style={{ fontSize: "5vmin" }}>Code 403</h2>
      <NavLink to={"/login"} style={{ fontSize: "5vmin" }}>
        Login now
      </NavLink>
    </div>
  );
};
