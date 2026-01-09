import { isAxiosError } from "axios";
import { connectionApi } from "../../api/connectionAPI";
import { User } from "../../types/models/user.model";

export const checkNewPasswordTokenAction = async (token: string) => {
  try {
    const { data } = await connectionApi.get<User>(`/tokens/check-token/${token}`);
    return data;
  } catch (error) {
    if(isAxiosError(error) && error.response) {
        throw new Error(error.response.data.message)
    }
  }
};