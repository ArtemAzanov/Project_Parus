import { api } from "..";
import { AuthDto, AuthResponseDto, LoginDto } from "@/types/auth/auth.type";

export const authController = {
    register: (data: AuthDto) => {
        return api.post<AuthResponseDto>('/api/v1/auth/register', data);
    },

    login: (data: LoginDto) => {
        return api.post<AuthResponseDto>('/api/v1/auth/login', data);
    },

    logout: ()=> {
        return api.post<string>('/api/v1/auth/logout', {})
    }
}