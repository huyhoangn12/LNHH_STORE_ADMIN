import { host } from "../constant";
import axios from "./my-axios";
import { ChatContentType } from "../types";

export const ChatApi = {
  async messagesList(user_id: string): Promise<ChatContentType[]> {
    return axios.get(`${host.BASE_URL}/chat/${user_id}/message`);
  },
};
