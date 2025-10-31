import { OrderStatus } from "../enum/OrderStatus";
import { BaseModel } from "./BaseModel";
import { OrderDetail } from "./OrderDetail";
import { User } from "./user";

export interface Order extends BaseModel {
  order_code: string;
  seller_id: string;
  seller: User;
  items: OrderDetail[];
  customer_id: string;
  customer: User;
  status: OrderStatus;
  order_date: string;
  payment_type: number;
}
