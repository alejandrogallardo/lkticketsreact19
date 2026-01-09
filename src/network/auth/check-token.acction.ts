import { isAxiosError } from "axios";
import { connectionApi } from "../../api/connectionAPI";

export const checkTokenAction = async (token: string)/*: Promise<AuthResponse>*/ => {
  try {
    const { data } = await connectionApi.get<any>(`/invitations/check-token/${token}`);
    return data;
  } catch (error) {
    if(isAxiosError(error) && error.response) {
        throw new Error(error.response.data.message)
    }
  }
};