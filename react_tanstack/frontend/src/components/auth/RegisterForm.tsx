import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from '@tanstack/react-router';
import type { RegisterPayload } from '@/schema/auth.schema';
import { useRegisterMutation } from '@/hooks/auth.hooks';
import { registerSchema } from '@/schema/auth.schema';
import { User, Mail, Lock, AlertCircle, Loader2 } from 'lucide-react';

export function RegisterForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterPayload>({
    resolver: zodResolver(registerSchema),
  });

  const { mutate, isPending, error: apiError } = useRegisterMutation();

  return (
    <div className="w-full space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Join the Elite
        </h1>
        <p className="text-sm text-zinc-400">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-medium text-primary hover:text-primary/80 transition-colors"
          >
            Sign in
          </Link>
        </p>
      </div>

      {/* Error Alert */}
      {apiError && (
        <div className="flex items-center gap-3 rounded-lg bg-red-500/10 border border-red-500/20 p-4 text-sm text-red-200 animate-in fade-in slide-in-from-top-2">
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
          <p>
            {(apiError as any).response?.data?.message ||
              'Registration failed. Please try again.'}
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit((data) => mutate(data))} className="space-y-4">
        {/* Full Name */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-300">
            Full Name
          </label>
          <div className="relative group">
            <div className="absolute left-3 top-2.5 text-zinc-500 group-focus-within:text-primary transition-colors">
              <User className="w-5 h-5" />
            </div>
            <input
              type="text"
              {...register('name')}
              placeholder="e.g. John Wick"
              className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200"
            />
          </div>
          {errors.name && (
            <p className="text-xs text-red-400 flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-red-400" />
              {errors.name.message}
            </p>
          )}
        </div>

        {/* Email */}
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

        {/* Password */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-300">
            Password
          </label>
          <div className="relative group">
            <div className="absolute left-3 top-2.5 text-zinc-500 group-focus-within:text-primary transition-colors">
              <Lock className="w-5 h-5" />
            </div>
            <input
              type="password"
              {...register('password')}
              placeholder="At least 8 characters"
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
          className="w-full relative group overflow-hidden bg-gradient-to-r from-primary to-secondary rounded-xl p-0.5 transition-all duration-300 hover:shadow-[0_0_20px_-5px_var(--color-primary)] disabled:opacity-50 disabled:cursor-not-allowed mt-2"
        >
          <div className="relative flex items-center justify-center gap-2 bg-zinc-900 group-hover:bg-opacity-0 transition-all duration-300 rounded-[10px] px-4 py-2.5">
            {isPending ? (
              <Loader2 className="w-5 h-5 animate-spin text-white" />
            ) : (
              <span className="font-semibold text-white group-hover:tracking-wider transition-all duration-300">
                Create Account
              </span>
            )}
          </div>
        </button>
      </form>
    </div>
  );
}