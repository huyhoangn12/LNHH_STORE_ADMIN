import { StatusCodes } from "http-status-codes";
import { host } from "../constant";
import { enqueueSnackbar } from "notistack";
import axios from "./my-axios";
import { Category } from "../interface";
import { BaseResponse } from "./../interface/base-response";

export const CateApi = {
  async ChangeActive(
    cate_id: string,
    is_active: boolean
  ): Promise<BaseResponse> {
    return axios
      .post(`${host.BASE_URL}/category/active/${cate_id}/${is_active}`)
      .then((res) => res.data);
  },
  async List(query?: Record<string, any>): Promise<Category[]> {
    try {
      const res = await axios.get(
        `${host.BASE_URL}/category/list?${new URLSearchParams(query)}`
      );
      return res.data;
    } catch (error) {
      enqueueSnackbar("Something went wrong, please try againt!", {
        variant: "error",
      });
      return [];
    }
  },
  /**
   *
   * @param payload
   * @returns
   */
  async Create(payload: any): Promise<Category | undefined> {
    return axios
      .post(`${host.BASE_URL}/category`, payload)
      .then((res) => res?.data?.data);
  },
  /**
   *
   * @param id
   * @param payload
   * @returns
   */
  async Update(id: string, payload: any): Promise<Category | undefined> {
    return axios
      .patch(`${host.BASE_URL}/category/${id}`, payload)
      .then((res) => res?.data?.data);
  },
  Delete(id: string): Promise<boolean> {
    return axios.delete(`${host.BASE_URL}/category/${id}`).then((res) => {
      if (res.data.status == StatusCodes.CONFLICT) {
        enqueueSnackbar("Category is using in a product, can't delete", {
          variant: "warning",
        });
        return false;
      }
      return true;
    });
  },
};
