import { BaseModel } from "./BaseModel";
import { User } from "./user";

export interface Chat extends BaseModel {
  owner_ids: string[];
  owners: User[];
  has_mess: boolean;
}
