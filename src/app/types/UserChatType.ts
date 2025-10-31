import { User } from "../interface/user";

export interface UserChatType extends User {
  has_mess: boolean;
}
