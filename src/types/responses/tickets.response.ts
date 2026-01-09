import { Ticket } from "../models/ticket";

export interface TicketResponse {
  data: Ticket[];
  count: number;
}