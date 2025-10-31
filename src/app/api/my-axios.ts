import axios, { AxiosResponse } from "axios";
import { host } from "../constant";
import { enqueueSnackbar } from "notistack";
import { StatusCodes } from "http-status-codes";
import { useAuthStore } from "../store/use-auth.store";
import { MyStatusCode } from "../enum/my-status-code";

axios.create({
  baseURL: host.BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

axios.interceptors.response.use(
  (response: AxiosResponse) => {
    switch (response.data.status) {
      case StatusCodes.CREATED: {
        enqueueSnackbar("Create success", {
          variant: "success",
        });
        break;
      }
      case MyStatusCode.DELETED: {
        enqueueSnackbar("Delete success", {
          variant: "success",
        });
        break;
      }
      case MyStatusCode.UPDATED: {
        enqueueSnackbar("Update success", {
          variant: "success",
        });
        break;
      }
      case StatusCodes.NOT_FOUND: {
        enqueueSnackbar("Resource not found!", {
          variant: "warning",
        });
        break;
      }
    }

    return response;
  },
  (error) => {
    if (error.response && error.response.status === StatusCodes.UNAUTHORIZED) {
      location.href = "/login";
    } else if (
      error.response &&
      error.response.status === StatusCodes.BAD_REQUEST
    ) {
      enqueueSnackbar("Something went wrong! please try againt", {
        variant: "error",
      });
    }

    return Promise.reject(error);
  }
);

axios.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token;

    config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => {
    enqueueSnackbar("Something went wrong! please try againt", {
      variant: "error",
    });
    return Promise.reject(error);
  }
);

export default axios;
