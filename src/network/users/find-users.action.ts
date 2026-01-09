import { isAxiosError } from "axios";
import { connectionApi } from "../../api/connectionAPI";
import type { UsersResponse } from "../../types/responses/users.response";

export const listUsersFindAction = async (limit: number, page: number, search: string) => {
  if(isNaN(page)) {
    page = 1
  }
  if(isNaN(limit)) {
    limit = 10
  }
  try {
    const { data } = await connectionApi.get<UsersResponse>('/users/search/by-term', {
      params: {
        limit,
        offset: (page - 1) * limit,
        search
      }
    });
    return data;
  } catch (error) {
    if(isAxiosError(error) && error.response) {
        throw new Error(error.response.data.message)
    }
  }
};