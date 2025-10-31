import { StatusCodes } from "http-status-codes";
import { host } from "../constant";
import { enqueueSnackbar } from "notistack";
import axios from "./my-axios";
import { Author } from "../interface";

export const AuthorApi = {
  /**
   *
   * @param author_id
   * @param status
   * @returns
   */
  ChangeActive(author_id: string, status: boolean) {
    return axios
      .patch(`${host.BASE_URL}/author/active/${author_id}/${status}`)
      .then((res) => res.data);
  },
  /**
   *
   * @param query
   * @returns
   */
  async List(query?: Record<string, any>): Promise<Author[] | undefined> {
    return axios
      .get(`${host.BASE_URL}/author?${new URLSearchParams(query)}`)
      .then((res) => res.data.data);
  },
  /**
   *
   * @param payload
   * @returns
   */
  Create(payload: any): Promise<Author | undefined> {
    return axios
      .post(`${host.BASE_URL}/author`, payload)
      .then((res) => res?.data?.data);
  },
  /**
   *
   * @param id
   * @param payload
   * @returns
   */
  Update(id: string, payload: any): Promise<Author | undefined> {
    return axios
      .patch(`${host.BASE_URL}/author/${id}`, payload)
      .then((res) => res?.data?.data);
  },
  /**
   *
   * @param id
   * @returns
   */
  Delete(id: string): Promise<boolean> {
    return axios.delete(`${host.BASE_URL}/author/${id}`).then((res) => {
      if (res.data.status == StatusCodes.CONFLICT) {
        enqueueSnackbar("Author is using in a product, can't delete", {
          variant: "warning",
        });
        return false;
      }
      return true;
    });
  },
};
