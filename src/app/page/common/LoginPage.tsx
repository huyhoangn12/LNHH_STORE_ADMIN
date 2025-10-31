import { enqueueSnackbar } from "notistack";
import { FormEvent, useState } from "react";
import { useLogin } from "../../hook/use-login";
import { useAuthStore } from "../../store/use-auth.store";
import { Role } from "../../enum/role";
import { useNavigate } from "react-router-dom";

export const LoginPage = () => {
  const identity = useAuthStore((s) => s.identity);
  const navigate = useNavigate();
  if (identity) {
    identity.role == Role.ADMIN ? navigate("/account") : navigate("/dashboard");
  }

  const [DoLogin] = useLogin();
  const [email, setEmail] = useState<string>();
  const [pass, setPass] = useState<string>();
  const OnSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email || !pass) {
      enqueueSnackbar("Enter email and password!", { variant: "warning" });
      return;
    }

    DoLogin(email, pass);
  };
  return (
    <div className="container-fluid p-0">
      <div className="row justify-content-center">
        <div
          className="col-sm-6 col-md-4 col-lg-4"
          style={{ transform: "translateY(50%)" }}
        >
          <div className="modal-content cs_modal">
            <div
              className="modal-header justify-content-center"
              style={{ background: "#A65B23" }}
            >
              <h5 className="modal-title text_white">Log in</h5>
            </div>
            <div className="modal-body">
              <form onSubmit={OnSubmit}>
                <div className="">
                  <input
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    className="form-control"
                    placeholder="Email"
                  />
                </div>
                <div className="">
                  <input
                    required
                    value={pass}
                    onChange={(e) => setPass(e.target.value)}
                    type="password"
                    className="form-control"
                    placeholder="Password"
                  />
                </div>
                <button type="submit" className="btn_1 full_width text-center">
                  Log in
                </button>
                <div className="text-center">
                  <span
                    data-bs-toggle="modal"
                    data-bs-target="#forgot_password"
                    data-bs-dismiss="modal"
                    className="pass_forget_btn hover-pointer"
                  >
                    Forget Password?
                  </span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
