import { BaseModel } from "./BaseModel";
import { Product } from "./product";
import { Supplier } from "./supplier";

export interface Inventory extends BaseModel {
  code: string;
  seller_id: string;

  product_id: string;
  product: Product;

  supplier_id: string;
  supplier: Supplier;
  remaining_quantity: number;
  imported_quantity: number;
  cost_price: number;
  imported_at: string;
}
