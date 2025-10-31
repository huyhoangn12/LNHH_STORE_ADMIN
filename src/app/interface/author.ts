import { BaseModel } from "./BaseModel";

export interface Author extends BaseModel {
  name: string;
  des: string;
  is_active: boolean;
}
