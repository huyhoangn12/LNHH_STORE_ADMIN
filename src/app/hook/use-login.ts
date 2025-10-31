import { useAuthStore } from "../store/use-auth.store";
import { LoginApi } from "../api";
import { StatusCodes } from "http-status-codes";
import { enqueueSnackbar } from "notistack";
import { MyStatusCode } from "../enum/my-status-code";
import { Role } from "../enum/role";
import { useNavigate } from "react-router-dom";
type DoLogin = (email: string, pass: string) => Promise<void>;
export function useLogin(): [DoLogin] {
  const setAuth = useAuthStore((s) => s.setAuth);
  const DoLogin = async (email: string, pass: string) => {
    const res = await LoginApi.DoLogin(email, pass);

    if (res?.status == MyStatusCode.LOGIN_FAIL) {
      enqueueSnackbar("Wrong email or password", { variant: "warning" });
      return;
    } else if (res.status == StatusCodes.CONFLICT) {
      enqueueSnackbar("Email must be verified", { variant: "warning" });
      return;
    } else if (res.status == MyStatusCode.DEACTIVE_ACC) {
      enqueueSnackbar("Account not active", { variant: "warning" });
      return;
    }

    if (!res.data) {
      return;
    }

    setAuth({
      identity: res.data.identity,
      token: res.data.token,
    });
    const naviagte = useNavigate();
    const redirect =
      res?.data?.identity?.role == Role.ADMIN ? "/account" : "/dashboard";
    naviagte(redirect);
  };

  return [DoLogin];
}
