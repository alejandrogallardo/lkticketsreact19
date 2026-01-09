import { isAxiosError } from "axios";
import { connectionApi } from "../../api/connectionAPI";
import { User } from "../../types/models/user.model";

export const changeUserStatus = async (id: number, status: boolean) => {
  try {
    const { data } = await connectionApi.patch<User>(`/users/${id}`, {
        is_active: status
    });
    return data;
  } catch (error) {
    if(isAxiosError(error) && error.response) {
        throw new Error(error.response.data.message)
    }
  }
};