import { API_CONSTANTS } from "./ApiConstant";
import { AXIOS, handleError } from "./ApiHandler";

export const AuthApi = {
  async LOGIN(body) {
    try {
      const response = await AXIOS.post(API_CONSTANTS.LOGIN, body, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (response?.statusText !== "OK") {
        throw new Error("Invalid Credentials");
      }
      return response;
    } catch (error) {
      return handleError(error);
    }
  },

  async SIGNUP(body) {
    try {
      const response = await AXIOS.post(API_CONSTANTS.SIGNUP, body, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (response?.status !== 201) {
        throw new Error("Invalid Data");
      }
      return response;
    } catch (error) {
      return handleError(error);
    }
  },
};
