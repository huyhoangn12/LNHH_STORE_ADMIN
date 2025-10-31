import { enqueueSnackbar } from "notistack";
import { host } from "../constant";
import { Feedback } from "../interface";
import axios from "./my-axios";

export const FeedbackApi = {
  async List(pro_id: string | undefined): Promise<Feedback[] | []> {
    try {
      const res = await axios.get(`${host.BASE_URL}/feedback/list/${pro_id}`);
      return res.data;
    } catch (error) {
      console.error("Error:", error);
      enqueueSnackbar("Something went wrong, please try againt!", {
        variant: "error",
      });
      return [];
    }
  },
};
