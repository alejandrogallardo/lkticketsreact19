import { isAxiosError } from "axios";
import { UserInvitationForm } from "../../types";
import { connectionApi } from "../../api/connectionAPI";

export const sendInvitationAction = async (formData: UserInvitationForm)/*: Promise<AuthResponse>*/ => {
  try {
    const { data } = await connectionApi.post<any>('/invitations', formData);
    return data;
  } catch (error) {
    if(isAxiosError(error) && error.response) {  
        throw new Error(error.response.data.message)
    }
  }
};