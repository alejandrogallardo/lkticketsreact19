import { isAxiosError } from "axios";
import { connectionApi } from "../../api/connectionAPI";
import type { User } from "../../types/models/user.model";
import type { UserEditForm } from "../../types";

export const updateUserAction = async (formData: UserEditForm, id: number) => {
  try {
    const {password_confirmation, ...rest} = formData;
    const { data } = await connectionApi.patch<User>(`/users/${id}`, rest);
    return data;
  } catch (error) {
    if(isAxiosError(error) && error.response) {
        throw new Error(error.response.data.message)
    }
  }
};