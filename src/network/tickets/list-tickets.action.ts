import { isAxiosError } from "axios";
import { connectionApi } from "../../api/connectionAPI";
import type { TicketResponse } from "../../types/responses/tickets.response";

export const listTicketsAction = async () => {
  try {
    const { data } = await connectionApi.get<TicketResponse>('/tickets');
    return data;
  } catch (error) {
    if(isAxiosError(error) && error.response) {
        throw new Error(error.response.data.message)
    }
  }
};