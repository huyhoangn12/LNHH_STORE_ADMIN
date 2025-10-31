import { BaseModel } from "./BaseModel";

export interface Message extends BaseModel {
  chat_id: string;
  sender_id: string;
  receiver_id: string;
  content: string;
}
