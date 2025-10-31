import { BaseModel } from "./BaseModel";

export interface Supplier extends BaseModel {
  name: string;
  phone: string;
  email: string;
  address: string;
  is_active: boolean;
}
