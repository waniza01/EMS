import axios from "axios";
import { API_CONSTANTS } from "./ApiConstant";
import { AuthApi } from "./AuthApi";
import { createCRUDOperations } from "./CRUD";

export const AXIOS = axios.create({
  baseURL: API_CONSTANTS.BASE_URL,
});

export const getAuthHeaders = () => ({
  Authorization: `Bearer ${localStorage.getItem("token")}`,
});

export const handleResponse = (response, expectedStatus) => {
  if (response?.status === 403) {
    throw new Error("You don't have rights for these actions..");
  }
  if (response?.status !== expectedStatus) {
    throw new Error("Something went wrong!!");
  }
  return response;
};

export const handleError = (error) => ({ error });

export const API_HANDLER = {
  AUTH: AuthApi,
  FOOD: createCRUDOperations("FOOD"),
  EQUIPMENT: createCRUDOperations("EQUIPMENT"),
  VENUE: createCRUDOperations("VENUE"),
  EVENT: createCRUDOperations("EVENT"),
};
