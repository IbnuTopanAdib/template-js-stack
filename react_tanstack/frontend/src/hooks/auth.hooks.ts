import { useMutation } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import type { AuthResponse, RegisterPayload } from '@/types/auth.type'
import { useAuthStore } from '@/store/auth.store'
import { loginWithEmailPassword, loginWithGoogle, logoutFunc, register } from '@/service/auth.service'

type LoginPayload = {
  email: string
  password: string
}

export const useGoogleLoginMutation = () => {
  const navigate = useNavigate()
  const setAuth = useAuthStore((state) => state.setAuth)

  return useMutation<AuthResponse, Error, string>({
    mutationFn: loginWithGoogle,
    onSuccess: (data) => {
      setAuth(data.user, data.accessToken, data.refreshToken)
      navigate({ to: '/dashboard' as any })
    },
    onError: (error: any) => {
      // Error handling UI bisa ditaruh disini atau di component via isError
      console.error(
        'Login Failed:',
        error.response?.data?.message || error.message,
      )
    },
  })
}

export const useLoginMutation = () => {
  const navigate = useNavigate()
  const setAuth = useAuthStore((state) => state.setAuth)

  return useMutation<AuthResponse, Error, LoginPayload>({
    mutationFn: ({ email, password }) => loginWithEmailPassword(email, password),
    onSuccess: (data) => {
      setAuth(data.user, data.accessToken, data.refreshToken)
      navigate({ to: '/dashboard' as any })
    },
    onError: (error: any) => {
      console.error(
        'Login Failed:',
        error.response?.data?.message || error.message,
      )
    },
  })
}

export const useRegisterMutation = () => {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  return useMutation({
    mutationFn: (regData: RegisterPayload) => register(regData),
    onSuccess: (data) => {
      setAuth(data.user, data.accessToken, data.refreshToken);
      navigate({ to: '/dashboard' });
    },
  });
};

export const useLogoutMutation = () => {
  const navigate = useNavigate()
  const { logout } = useAuthStore.getState()

  return useMutation<void, Error, string>({
    mutationFn: logoutFunc,
    onSettled: () => {
      // Apapun hasilnya (sukses/gagal), hapus state di client dan redirect
      logout()
      navigate({ to: '/login' as any })
    },
  })
}
