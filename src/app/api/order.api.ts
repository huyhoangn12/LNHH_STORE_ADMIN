import { host } from "../constant";
import axios from "./my-axios";
import { OrderDetail } from "../interface";
import { RevenueByDateType } from "../types";
import { OrderStatus } from "../enum";
import { MyStatusCode } from "../enum/my-status-code";
export interface OrderTodayRes {
  count: number;
  revenue: number;
}
export const OrderApi = {
  async RevenueByDate(
    start_date: string,
    end_date: string
  ): Promise<RevenueByDateType[] | []> {
    return axios
      .post(`${host.BASE_URL}/order/revenue-by-date`, {
        start_date,
        end_date,
      })
      .then((res) => res.data.data);
  },

  /**
   *
   * @returns
   */
  orderToday(): Promise<OrderTodayRes> {
    return axios
      .get(`${host.BASE_URL}/order/today`)
      .then((res) => res.data.data);
  },
  /**
   *
   */
  async updateOrderStatus(order_id: string, status: OrderStatus) {
    return axios
      .patch(`${host.BASE_URL}/order/${order_id}/status`, { status })
      .then((res) => res.data?.status == MyStatusCode.UPDATED);
  },
  /**
   *
   */
  async OrderDetail(order_id: string): Promise<OrderDetail[]> {
    return axios
      .get(`${host.BASE_URL}/order/${order_id}/detail`)
      .then((res) => res.data?.data);
  },
};
