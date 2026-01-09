import { isAxiosError } from "axios";
import { connectionApi } from "../../api/connectionAPI";
import { User } from "../../types/models/user.model";

export const changeRoleAction = async (id: number, role: number) => {
  try {
    const { data } = await connectionApi.patch<User>(`/users/${id}`, {
        role_id: role
    });
    return data;
  } catch (error) {
    if(isAxiosError(error) && error.response) {
        throw new Error(error.response.data.message)
    }
  }
};