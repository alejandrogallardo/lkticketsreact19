import { z } from 'zod'

/** Auth and Users */
const authSchema = z.object({
    name: z.string(),
    surname: z.string(),
    email: z.string().email(),
    password: z.string(),
    is_active: z.boolean(),
    role_id: z.number(),
    current_password: z.string(),
    password_confirmation: z.string(),
    token: z.string(),
})

type Auth = z.infer<typeof authSchema>
export type UserLoginForm = Pick<Auth, 'email' | 'password'>
export type UserEmailForm = Pick<Auth, 'email'>
export type UserRegistrationForm = Pick<Auth, 'name' | 'surname' | 'email' | 'password' | 'password_confirmation' | 'role_id'>
export type NewPasswordForm = Pick<Auth, 'password' | 'password_confirmation'>
export type UserRegistrationData = Pick<Auth, 'name' | 'surname' | 'email' | 'password' | 'role_id'>
export type UserInvitationForm = Pick<Auth, 'email' | 'role_id'>
export type EditRoleForm = Pick<Auth, 'role_id'>

const userEditSchema = z.object({
    name: z.string().optional(),
    surname: z.string().optional(),
    email: z.email().optional(),
    password: z.string().optional(),
    password_confirmation: z.string().optional(),
    is_active: z.boolean().optional(),
    role_id: z.number().optional(),
})
export type UserEditForm = z.infer<typeof userEditSchema>

/** Tickets */
const ticketSchema = z.object({
    title: z.string(),
    description: z.string(),
    email: z.email(),
})
type Ticket = z.infer<typeof ticketSchema>
export type CreateTicket = Pick<Ticket, 'title' | 'description' | 'email'>