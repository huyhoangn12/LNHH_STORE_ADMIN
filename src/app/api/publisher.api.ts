import { StatusCodes } from "http-status-codes";
import { host } from "../constant";
import { enqueueSnackbar } from "notistack";
import axios from "./my-axios";
import { BaseResponse } from "../interface/base-response";
import { Publisher } from "../interface/publisher";

export const PublisherAPI = {
  /**
   *
   * @param pub_id
   * @param is_active
   * @returns
   */
  async ChangeActive(
    pub_id: string,
    is_active: boolean
  ): Promise<BaseResponse> {
    return axios
      .post(`${host.BASE_URL}/publisher/active/${pub_id}/${is_active}`)
      .then((res) => res?.data);
  },

  /**
   *
   * @param query
   * @returns
   */
  async List(query?: Record<string, any>): Promise<Publisher[]> {
    return axios
      .get(`${host.BASE_URL}/publisher?${new URLSearchParams(query)}`)
      .then((res) => res?.data?.data);
  },

  /**
   *
   * @param pub_name
   * @returns
   */
  async Create(payload: any): Promise<Publisher | undefined> {
    return axios.post(`${host.BASE_URL}/publisher`, payload).then((res) => {
      if (res.data.status == StatusCodes.CONFLICT) {
        enqueueSnackbar(
          "Publisher name is existed, please enter an other name!",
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
   * @param pub
   * @returns
   */
  async Update(_id: string, payload: any): Promise<Publisher | undefined> {
    return axios
      .patch(`${host.BASE_URL}/publisher/${_id}`, payload)
      .then((res) => {
        if (res.data.status == StatusCodes.CONFLICT) {
          enqueueSnackbar(
            "Publisher name is existed, please enter an other name!",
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
    return axios.delete(`${host.BASE_URL}/publisher/${id}`).then((res) => {
      if (res?.data.status == StatusCodes.CONFLICT) {
        enqueueSnackbar("Publisher is using in a product, can't delete", {
          variant: "warning",
        });
        return false;
      }
      return true;
    });
  },
};
