import { BaseModel } from "./BaseModel";
import { Product } from "./product";
import { User } from "./user";

export interface Feedback extends BaseModel {
  user: User | string | undefined;
  content: string | undefined;
  product: Product | string | undefined;
  star: number | undefined;
}
