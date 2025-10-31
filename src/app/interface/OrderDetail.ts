import { BaseModel } from "./BaseModel";
import { Product } from "./product";

export interface OrderDetail extends BaseModel {
  product_id: string;
  product: Product;
  order_id: string;
  quantity: number;
  price_sell: number; // set khi đã check out
  total_cost_price: number; // Giá vốn tính theo FIFO ,set khi đã check out
}
