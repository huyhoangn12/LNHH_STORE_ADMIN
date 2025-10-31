import { BaseModel } from "./BaseModel";

export interface Category extends BaseModel {
  name: string;
  is_active: boolean;
}
