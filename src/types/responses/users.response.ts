import { User } from "../models/user.model";

export interface UsersResponse {
    count: number;
    data: User[];
}