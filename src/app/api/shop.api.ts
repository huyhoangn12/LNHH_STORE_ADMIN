import { MyStatusCode } from "../enum/my-status-code";
import axios from "./my-axios";

export const ShopApi = {
  /**
   *
   * @param payload
   * @returns
   */
  create(payload: any) {
    return axios.post("/shop", payload).then((res) => res?.data?.data);
  },
  /**
   *
   * @param id
   * @param payload
   * @returns
   */
  update(id: string, payload: any) {
    return axios.patch(`/shop/${id}`, payload).then((res) => res?.data?.data);
  },
  /**
   *
   * @param id
   * @returns
   */
  delete(id: string): Promise<boolean> {
    return axios.delete(`/shop/${id}`).then((res) => {
      return res.data.status == MyStatusCode.DELETED;
    });
  },
};
