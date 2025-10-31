import { host } from "../constant";
import axios from "./my-axios";
export const InventoryAPI = {
  /**
   *
   * @param payload
   * @returns
   */
  create(payload: any) {
    return axios
      .post(`${host.BASE_URL}/inventory`, payload)
      .then((res) => res?.data?.data);
  },
  /**
   *
   * @param id
   * @param payload
   * @returns
   */
  update(id: string, payload: any) {
    return axios
      .patch(`${host.BASE_URL}/inventory/${id}`, payload)
      .then((res) => res?.data?.data);
  },

  /**
   *
   * @param id
   * @returns
   */
  delete(id: string) {
    return axios
      .delete(`${host.BASE_URL}/inventory/${id}`)
      .then(() => true)
      .catch(() => false);
  },
};
