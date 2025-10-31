import { NavLink } from "react-router-dom";
import logo from "../../../../assets/img/logo.png";
import {
  faBook,
  faChartLine,
  faLayerGroup,
  faMessage,
  faTruckField,
  faUpload,
  faUsers,
  faUserTag,
  faWarehouse,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect } from "react";
import { useAuthStore } from "../../../store/use-auth.store";
import { Role } from "../../../enum/role";
import { Paper } from "@mui/material";
export const NavBar = () => {
  useEffect(() => {
    $(".sidebar_icon").on("click", function () {
      $(".sidebar").toggleClass("active_sidebar");
    });
    $(".sidebar_close_icon i").on("click", function () {
      $(".sidebar").removeClass("active_sidebar");
    });
  });

  const identity = useAuthStore((s) => s.identity);
  return (
    <Paper
      elevation={3}
      className="sidebar vertical-scroll ps-container ps-theme-default ps-active-y"
    >
      <div className="logo d-flex justify-content-between">
        <img src={logo} alt="logo" />
      </div>
      <ul id="sidebar_menu" className="metismenu">
        {identity?.role == Role.SHOP ? (
          <li className="">
            <NavLink to={"/dashboard"}>
              <div className="  ">
                <FontAwesomeIcon icon={faChartLine} size="lg" />
              </div>
              <span>Dashboard</span>
            </NavLink>
          </li>
        ) : (
          <li className="">
            <NavLink to={"/account"}>
              <div className="  ">
                <FontAwesomeIcon icon={faUsers} size="lg" />
              </div>
              <span>Account</span>
            </NavLink>
          </li>
        )}
        <li className="">
          <NavLink to={"/category"}>
            <div className="  ">
              <FontAwesomeIcon icon={faLayerGroup} size="lg" />
            </div>
            <span>Category</span>
          </NavLink>
        </li>
        <li className="">
          <NavLink to={"/author"}>
            <div className="  ">
              <FontAwesomeIcon icon={faUserTag} size="lg" />
            </div>
            <span>Author</span>
          </NavLink>
        </li>
        <li className="">
          <NavLink to={"/supplier"}>
            <div className="  ">
              <FontAwesomeIcon icon={faTruckField} size="lg" />
            </div>
            <span>Supplier</span>
          </NavLink>
        </li>
        <li className="">
          <NavLink to={"/publisher"}>
            <div className="  ">
              <FontAwesomeIcon icon={faUpload} size="lg" />
            </div>
            <span>Publisher</span>
          </NavLink>
        </li>
        {identity?.role == Role.SHOP ? (
          <>
            <li className="">
              <NavLink to={"/product"}>
                <div className="  ">
                  <FontAwesomeIcon icon={faBook} size="lg" />
                </div>
                <span>Product</span>
              </NavLink>
            </li>
            <li className="">
              <NavLink to={"/inventory"}>
                <div className="  ">
                  <FontAwesomeIcon icon={faWarehouse} size="lg" />
                </div>
                <span>Inventory</span>
              </NavLink>
            </li>
            <li className="">
              <NavLink to={"/chat"}>
                <div className="  ">
                  <FontAwesomeIcon icon={faMessage} size="lg" />
                </div>
                <span>Chat</span>
              </NavLink>
            </li>
          </>
        ) : (
          <></>
        )}
      </ul>
    </Paper>
  );
};
