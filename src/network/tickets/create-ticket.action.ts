import { isAxiosError } from "axios";
import { connectionApi } from "../../api/connectionAPI";
import { CreateTicket } from "../../types";

export const createTicketAction = async (formData: CreateTicket) => {
  try {
    const { data } = await connectionApi.post<any>('/tickets', formData);
    return data;
  } catch (error) {
    if(isAxiosError(error) && error.response) {
        throw new Error(error.response.data.message)
    }
  }
};