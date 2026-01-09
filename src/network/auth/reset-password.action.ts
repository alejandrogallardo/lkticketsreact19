import { isAxiosError } from "axios";
import { connectionApi } from "../../api/connectionAPI";
import { User } from "../../types/models/user.model";

export const resetPasswordAction = async (id: number, password: string) => {
  try {
    const { data } = await connectionApi.patch<User>(`/users/${id}`, {
        password,
    });
    return data;
  } catch (error) {
    if(isAxiosError(error) && error.response) {
        throw new Error(error.response.data.message)
    }
  }
};