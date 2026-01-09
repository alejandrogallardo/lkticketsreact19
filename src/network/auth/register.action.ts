import { isAxiosError } from "axios";
import { UserRegistrationData } from "../../types";
import { connectionApi } from "../../api/connectionAPI";

export const registerAction = async (formData: UserRegistrationData)/*: Promise<AuthResponse>*/ => {
  try {
    const { data } = await connectionApi.post<any>('/users', formData);
    return data;
  } catch (error) {
    if(isAxiosError(error) && error.response) {
        throw new Error(error.response.data.message)
    }
  }
};