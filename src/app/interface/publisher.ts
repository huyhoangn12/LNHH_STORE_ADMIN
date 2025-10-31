import { BaseModel } from "./BaseModel";

export interface Publisher extends BaseModel {
  name: string;
  des: string;
  is_active: boolean;
}
