import avt from "../../../../assets/img/favicon.png";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Stack } from "@mui/material";
import { useState } from "react";
import { ChangePassDialog } from "../../../components/ChangePassDialog";
import { UserApi } from "../../../api";
import { useAuthStore } from "../../../store/use-auth.store";
import { useNavigate } from "react-router-dom";
export const Header = () => {
  const identity = useAuthStore((s) => s.identity);
  const clearAuth = useAuthStore((s) => s.clearAuth);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const OnUpdatePass = async (current_pass: string, new_pass: string) => {
    const res = await UserApi.UpdatePass(current_pass, new_pass);
    if (res) {
      setIsOpen(false);
    }
  };
  const navigate = useNavigate();
  const OnLogoutClicked = () => {
    navigate("/login");
    clearAuth();
  };
  return (
    <div className="container-fluid g-0">
      <div className="row">
        <div className="col-lg-12 p-0">
          <div className="header_iner d-flex justify-content-between align-items-center">
            <ChangePassDialog
              isOpen={isOpen}
              Callback={OnUpdatePass}
              onClose={() => setIsOpen(false)}
            />
            <div className="sidebar_icon d-lg-none ms-2 hover-pointer">
              <FontAwesomeIcon icon={faBars} size="lg" />
            </div>
            <div className="serach_field-area d-flex align-items-center"></div>
            <div className="header_right d-flex justify-content-between align-items-center">
              <div className="profile_info">
                <img src={avt} alt="avt" />
                <div className="profile_info_iner">
                  <div className="profile_author_name">
                    <p>{identity?.full_name}</p>
                  </div>
                  <div className="profile_info_details">
                    <Stack direction={"column"} gap={3}>
                      <span
                        className="hover-pointer"
                        onClick={() => setIsOpen(true)}
                      >
                        Change password
                      </span>
                      <span className="hover-pointer" onClick={OnLogoutClicked}>
                        Log Out
                      </span>
                    </Stack>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
