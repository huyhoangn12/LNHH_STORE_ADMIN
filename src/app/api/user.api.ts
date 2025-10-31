import { enqueueSnackbar } from "notistack";
import { host } from "../constant";
import axios from "./my-axios";
import { AxiosError } from "axios";
import { StatusCodes } from "http-status-codes";
import { MyStatusCode } from "../enum/my-status-code";

export const UserApi = {
  /**
   *
   * @param id
   * @param is_active
   * @returns
   */
  DeactivateAccount(id: string, is_active: boolean) {
    return axios
      .patch(`${host.BASE_URL}/user/${id}/active/${is_active}`)
      .then((res) => {
        return res?.data?.status == MyStatusCode.UPDATED;
      });
  },
  async UpdatePass(current_pass: string, new_pass: string): Promise<boolean> {
    try {
      await axios.post(`${host.BASE_URL}/user/update-pass`, {
        current_pass,
        new_pass,
      });
      enqueueSnackbar("Update password successfully", {
        variant: "success",
      });
      return true;
    } catch (error: AxiosError | any) {
      console.error("Error:", error);
      if (error.status == StatusCodes.BAD_REQUEST) {
        enqueueSnackbar("Wrong current password!", {
          variant: "error",
        });
      } else {
        enqueueSnackbar("Something went wrong, please try againt!", {
          variant: "error",
        });
      }

      return false;
    }
  },
};
