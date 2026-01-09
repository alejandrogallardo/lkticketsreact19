// import { isAxiosError } from "axios";
import { connectionApi } from "../../api/connectionAPI";
// import { UserLoginForm } from "../../types";

export const checkAuthAction = async () => {
  const token = localStorage.getItem('token');
  if (!token) throw new Error('No hay token');
  try {
    const { data } = await connectionApi.get<any>('/users/auth/check-status');
    localStorage.setItem('token', data.token);
    return data;
  } catch (error) {
    /*if(isAxiosError(error) && error.response) {
        throw new Error(error.response.data.message)
    }*/
    localStorage.removeItem('token');
    throw new Error('Token no valido o expirado.')
  }
};