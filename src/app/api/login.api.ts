import { host } from "../constant";
import axios from "./my-axios";
import { Identity } from "./../store/use-auth.store";
import { BaseResponse } from "../interface/base-response";
interface LoginRes {
  token: string;
  identity: Identity;
}
export const LoginApi = {
  async DoLogin(email: string, pass: string): Promise<BaseResponse<LoginRes>> {
    return axios
      .post(`${host.BASE_URL}/auth/login`, {
        email,
        pass,
      })
      .then((res) => res.data);
  },
};
