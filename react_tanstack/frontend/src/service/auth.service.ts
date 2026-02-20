import type { AuthResponse, RegisterPayload } from '@/types/auth.type'
import { api } from '@/lib/api'

export const loginWithGoogle = async (
  googleToken: string,
): Promise<AuthResponse> => {
  const response = await api.post<{ data: AuthResponse }>('/auth/google', {
    idToken: googleToken,
    device: navigator.userAgent,
  })
  return response.data.data
}

export const loginWithEmailPassword = async (
  email: string,
  password: string,
): Promise<AuthResponse> => {
  const response = await api.post<{ data: AuthResponse }>('/auth/login', {
    email,
    password,
    device: navigator.userAgent,
  })
  return response.data.data
}

export const register = async ( data : RegisterPayload): Promise<AuthResponse> => {
  const response = await api.post<{ data: AuthResponse }>('/auth/register', {
    ...data,
    device: navigator.userAgent,
  })
  return response.data.data
}

export const logoutFunc = async (refreshToken: string) => {
  await api.post('/auth/logout', { refreshToken })
}
