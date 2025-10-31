import { BaseModel } from "./BaseModel";

export interface User extends BaseModel {
  email: string;
  full_name: string;
  avatar: string;
  phone: string;
  address: string;
  is_activated: boolean;
  email_verified: boolean;
}
