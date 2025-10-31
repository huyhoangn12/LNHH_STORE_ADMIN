import { host } from "../constant";
import { enqueueSnackbar } from "notistack";
import axios from "./my-axios";
import { Product } from "../interface";
import { MyStatusCode } from "../enum/my-status-code";

export const ProductApi = {
  async Search(name: string): Promise<Product[] | []> {
    try {
      const res = await axios.get(
        `${host.BASE_URL}/product/search?name=/${name}/i`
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
   * @param id
   * @returns
   */
  async Detail(id: string): Promise<Product | undefined> {
    return axios
      .get(`${host.BASE_URL}/product/${id}`)
      .then((res) => res?.data?.data);
  },
  async List(): Promise<Product[] | undefined> {
    try {
      const res = await axios.get(`${host.BASE_URL}/product/list`);
      return res.data;
    } catch (error) {
      enqueueSnackbar("Something went wrong, please try againt!", {
        variant: "error",
      });
      return;
    }
  },
  /**
   *
   * @param product_form
   * @returns
   */
  async Create(product_form: FormData): Promise<Product | undefined> {
    return axios
      .post(`${host.BASE_URL}/product`, product_form, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((res) => res.data.data);
  },
  /**
   *
   * @param id
   * @param form_data
   * @returns
   */
  async Update(id: string, form_data: FormData): Promise<Product | undefined> {
    return axios
      .patch(`${host.BASE_URL}/product/${id}`, form_data, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((res) => res.data.data);
  },
  async Delete(id: string): Promise<boolean> {
    return axios
      .delete(`${host.BASE_URL}/product/${id}`)
      .then((res) => res?.data?.status == MyStatusCode.DELETED);
  },
};
