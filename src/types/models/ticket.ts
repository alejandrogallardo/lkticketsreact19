import { Priority } from "./priority.model";
import { Status } from "./status.model";
import { User } from "./user.model";

export interface Ticket {
  id: number;
  code: string;
  title: string;
  description: string;
  status_id: number;
  assignment: string | null;
  priority_id: number;
  created_by: number;
  updated_by: number;
  created_at: string;
  updated_at: string;
  closed_at: string | null;

  status: Status;
  priority: Priority;

  assignedUser: User | null;
  createdByUser: User;
  updatedByUser: User;
}
