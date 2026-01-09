import { Role } from "../models/role.model";

export interface RolesResponse {
    count: number;
    data: Role[];
}