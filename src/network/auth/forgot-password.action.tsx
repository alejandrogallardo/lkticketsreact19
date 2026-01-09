import { isAxiosError } from "axios";
import { connectionApi } from "../../api/connectionAPI";
import type { UserEmailForm } from "../../types"

export async function forgotPasswordAction(formData: UserEmailForm) {
    try {
        const url = '/tokens'
        const {data} = await connectionApi.post<string>(url, formData)
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}