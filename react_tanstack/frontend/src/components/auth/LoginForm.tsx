import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from '@tanstack/react-router'
import { GoogleLogin } from '@react-oauth/google'
import { AlertCircle, Loader2, Lock, Mail } from 'lucide-react';
import type { LoginPayload } from '@/schema/auth.schema';
import { loginSchema } from '@/schema/auth.schema'
import { useGoogleLoginMutation, useLoginMutation } from '@/hooks/auth.hooks';

export function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginPayload>({
    resolver: zodResolver(loginSchema),
  })

  const loginMutation = useLoginMutation()
  const googleMutation = useGoogleLoginMutation()

  const onSubmit = (data: LoginPayload) => {
    loginMutation.mutate(data)
  }

  const isPending = loginMutation.isPending || googleMutation.isPending
  const apiError = loginMutation.error || googleMutation.error

  return (
    <div className="w-full space-y-6">

      {/* Error Alert */}
      {apiError && (
        <div className="flex items-center gap-3 rounded-lg bg-red-500/10 border border-red-500/20 p-4 text-sm text-red-200 animate-in fade-in slide-in-from-top-2">
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
          <p>
            {(apiError as any).response?.data?.message ||
              'Login failed. Please try again.'}
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Email Field */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-300">
            Email Address
          </label>
          <div className="relative group">
            <div className="absolute left-3 top-2.5 text-zinc-500 group-focus-within:text-primary transition-colors">
              <Mail className="w-5 h-5" />
            </div>
            <input
              type="email"
              {...register('email')}
              placeholder="name@example.com"
              className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200"
            />
          </div>
          {errors.email && (
            <p className="text-xs text-red-400 flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-red-400" />
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Password Field */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-zinc-300">
              Password
            </label>
            <Link
              to="/"
              className="text-xs font-medium text-zinc-500 hover:text-primary transition-colors"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative group">
            <div className="absolute left-3 top-2.5 text-zinc-500 group-focus-within:text-primary transition-colors">
              <Lock className="w-5 h-5" />
            </div>
            <input
              type="password"
              {...register('password')}
              placeholder="••••••••"
              className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200"
            />
          </div>
          {errors.password && (
            <p className="text-xs text-red-400 flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-red-400" />
              {errors.password.message}
            </p>
          )}
        </div>



        {/* Submit Button */}
        <button
          type="submit"
          disabled={isPending}
          className="w-full relative group overflow-hidden bg-linear-to-r from-primary to-secondary rounded-xl p-0.5 transition-all duration-300 hover:shadow-[0_0_20px_-5px_var(--color-primary)] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <div className="relative flex items-center justify-center gap-2 bg-zinc-900 group-hover:bg-opacity-0 transition-all duration-300 rounded-[10px] px-4 py-2.5">
            {isPending ? (
              <Loader2 className="w-5 h-5 animate-spin text-white" />
            ) : (
              <span className="font-semibold text-white group-hover:tracking-wider transition-all duration-300">
                Sign In
              </span>
            )}
          </div>
        </button>

        <p className="text-sm text-zinc-400">
          First time here?{' '}
          <Link
            to="/register"
            className="font-medium text-primary hover:text-primary/80 transition-colors"
          >
            Create an account
          </Link>
        </p>
      </form>

      {/* Divider */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-white/10" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-transparent px-2 text-zinc-500 font-medium tracking-wider">
            Or continue with
          </span>
        </div>
      </div>

      {/* Google Button Container */}
      {/* 
        GoogleLogin from @react-oauth/google renders an iframe which is hard to style completely. 
        We wrap it in a container to try and center/align it.
      */}
      <div className="flex justify-center w-full">
        <div className="overflow-hidden rounded-full border border-white/10 hover:border-white/20 transition-colors bg-white/5 p-1">
          <GoogleLogin
            onSuccess={(res) =>
              res.credential && googleMutation.mutate(res.credential)
            }
            onError={() => console.error('Google Login Failed')}
            text="continue_with"
            shape="circle"
            theme="filled_black"
            size="large"
            width="300"
          />
        </div>
      </div>
    </div>
  )
}
