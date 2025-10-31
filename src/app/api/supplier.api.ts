import { StatusCodes } from "http-status-codes";
import { host } from "../constant";
import { enqueueSnackbar } from "notistack";
import axios from "./my-axios";
import { BaseResponse } from "../interface/base-response";
import { Supplier } from "../interface/supplier";
import { MyStatusCode } from "../enum/my-status-code";

export const SupApi = {
  /**
   *
   * @param sup_id
   * @param is_active
   * @returns
   */
  async ChangeActive(
    sup_id: string,
    is_active: boolean
  ): Promise<BaseResponse> {
    return axios
      .post(`${host.BASE_URL}/supplier/active/${sup_id}/${is_active}`)
      .then((res) => res?.data);
  },
  /**
   *
   * @param query
   * @returns
   */
  async List(query?: Record<string, any>): Promise<BaseResponse<Supplier[]>> {
    return axios
      .get(`${host.BASE_URL}/supplier?${new URLSearchParams(query)}`)
      .then((res) => res.data);
  },
  /**
   *
   * @param payload
   * @returns
   */
  async Create(payload: any): Promise<Supplier | undefined> {
    return axios.post(`${host.BASE_URL}/supplier`, payload).then((res) => {
      if (res.data.status == StatusCodes.CONFLICT) {
        enqueueSnackbar(
          "Supplier name is existed, please enter an other name!",
          {
            variant: "warning",
          }
        );
        return undefined;
      }
      if (res.data.status == StatusCodes.CREATED) {
        return res.data.data;
      }
    });
  },
  /**
   *
   * @param cate
   * @returns
   */
  async Update(id: string, payload: any): Promise<Supplier | undefined> {
    return axios
      .patch(`${host.BASE_URL}/supplier/${id}`, payload)
      .then((res) => {
        if (res?.data?.status == StatusCodes.CONFLICT) {
          enqueueSnackbar(
            "Supplier name is existed, please enter an other name!",
            {
              variant: "warning",
            }
          );
          return undefined;
        }
        return res.data.data;
      });
  },
  /**
   *
   * @param id
   * @returns
   */
  async Delete(id: string): Promise<boolean> {
    return axios.delete(`${host.BASE_URL}/supplier/${id}`).then((res) => {
      if (res?.data?.status == StatusCodes.CONFLICT) {
        enqueueSnackbar("Supplier is using in a product, can't delete", {
          variant: "warning",
        });
        return false;
      }
      if (res?.data?.status == MyStatusCode.DELETED) {
        return true;
      }
      return false;
    });
  },
};
