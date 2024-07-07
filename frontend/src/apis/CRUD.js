import { API_CONSTANTS } from "./ApiConstant";
import {
  AXIOS,
  getAuthHeaders,
  handleError,
  handleResponse,
} from "./ApiHandler";

export const createCRUDOperations = (entity, expectedCreateStatus = 201) => ({
  async CREATE(body) {
    try {
      const response = await AXIOS.post(API_CONSTANTS[entity], body, {
        headers: {
          "Content-Type": "multipart/form-data",
          ...getAuthHeaders(),
        },
      });
      return handleResponse(response, expectedCreateStatus);
    } catch (error) {
      return handleError(error);
    }
  },

  async READ() {
    try {
      const response = await AXIOS.get(API_CONSTANTS[entity], {
        headers: getAuthHeaders(),
      });
      return handleResponse(response, 200);
    } catch (error) {
      return handleError(error);
    }
  },

  async UPDATE(body, id) {
    try {
      const response = await AXIOS.patch(
        `${API_CONSTANTS[entity]}${id}`,
        body,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            ...getAuthHeaders(),
          },
        }
      );

      return handleResponse(response, 200);
    } catch (error) {
      return handleError(error);
    }
  },

  async DELETE(id) {
    try {
      const response = await AXIOS.delete(`${API_CONSTANTS[entity]}${id}`, {
        headers: getAuthHeaders(),
      });
      return handleResponse(response, 200);
    } catch (error) {
      return handleError(error);
    }
  },
});
