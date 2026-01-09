import { isAxiosError } from "axios";
import { connectionApi } from "../../api/connectionAPI";
import { UserLoginForm } from "../../types";
import type { LoginResponse } from "../../types/responses/login.response";

export const loginAction = async (formData: UserLoginForm) => {
  try {
    const { data } = await connectionApi.post<LoginResponse>('/users/login', formData);
    return data;
  } catch (error) {
    if(isAxiosError(error) && error.response) {
        throw new Error(error.response.data.message)
    }
  }
};