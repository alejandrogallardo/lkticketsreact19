import { isAxiosError } from "axios";
import { connectionApi } from "../../api/connectionAPI";
import type { UsersResponse } from "../../types/responses/users.response";

export const listUsersAction = async (limit: number, page: number)/*: Promise<UsersResponse>*/ => {
  if(isNaN(page)) {
    page = 1
  }
  if(isNaN(limit)) {
    limit = 10
  }
  try {
    const { data } = await connectionApi.get<UsersResponse>('/users', {
      params: {
        limit,
        offset: (page - 1) * limit
      }
    });
    return data;
  } catch (error) {
    if(isAxiosError(error) && error.response) {
        throw new Error(error.response.data.message)
    }
  }
};