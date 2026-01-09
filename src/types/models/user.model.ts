import { Role } from "./role.model";

export interface User {
    id: number;
    name: string;
    surname: string;
    email: string;
    is_active: boolean
    role_id: number;
    role: Role;
    created_at: Date;
    updated_at: Date;
}
