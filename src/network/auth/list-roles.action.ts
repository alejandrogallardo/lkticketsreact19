import { isAxiosError } from "axios";
import { connectionApi } from "../../api/connectionAPI";
import { RolesResponse } from "../../types/responses/roles.response";

export const listRolesAction = async () => {
  try {
    const { data } = await connectionApi.get<RolesResponse>('/roles');
    return data;
  } catch (error) {
    if(isAxiosError(error) && error.response) {
        throw new Error(error.response.data.message)
    }
  }
};