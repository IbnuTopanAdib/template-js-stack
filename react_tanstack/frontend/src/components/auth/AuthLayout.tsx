import { Gamepad2, ShieldCheck, Trophy, Zap } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'

interface AuthLayoutProps {
  children: ReactNode
  title?: string
  subtitle?: string
}

export const AuthLayout = ({
  children,
  title = 'Welcome Back',
  subtitle = 'Enter your credentials to continue',
}: AuthLayoutProps) => {
  return (
    <div className="min-h-screen w-full bg-background text-zinc-100 flex relative overflow-hidden font-sans">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-primary/20 blur-[120px] animate-pulse" />
        <div className="absolute top-[40%] right-[0%] w-[40%] h-[40%] rounded-full bg-secondary/10 blur-[120px] animate-pulse delay-1000" />
        <div className="absolute bottom-[0%] left-[20%] w-[30%] h-[30%] rounded-full bg-accent/10 blur-[100px]" />

        {/* Metric Grid Overlay */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* Left Side - Branding (Hidden on mobile) */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 xl:p-16 relative z-10 border-r border-white/5 bg-surface/30 backdrop-blur-sm">
        {/* Logo Area */}
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="relative">
            <div className="absolute -inset-1 bg-linear-to-r from-primary to-secondary rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-200"></div>
            <div className="relative p-2 bg-surface rounded-lg border border-white/10">
              <Gamepad2 className="w-8 h-8 text-white" />
            </div>
          </div>
          <span className="text-2xl font-bold tracking-tighter text-white">
            AFK <span className="text-primary">MASTER</span>
          </span>
        </div>

        {/* Hero Content */}
        <div className="space-y-8 max-w-lg">
          <h1 className="text-5xl xl:text-6xl font-black leading-[1.1] tracking-tight">
            Level Up Your <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary via-secondary to-accent animate-[glow_3s_infinite]">
              Gaming Experience
            </span>
          </h1>
          <p className="text-lg text-zinc-400 font-light leading-relaxed">
            Professional boosting services at your fingertips. Join the elite
            community of gamers and boosters today. fast, secure, and reliable.
          </p>

          <div className="grid grid-cols-2 gap-6 pt-4">
            <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
              <div className="p-2 rounded-lg bg-primary/20 text-primary mt-1">
                <Trophy className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Top Rated</h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Verified pro boosters
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
              <div className="p-2 rounded-lg bg-accent/20 text-accent mt-1">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Instant</h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Fast order delivery
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors col-span-2">
              <div className="p-2 rounded-lg bg-secondary/20 text-secondary mt-1">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Secure Payments</h3>
                <p className="text-xs text-zinc-400 mt-1">
                  100% money back guarantee protected
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center gap-6 text-sm text-zinc-500 font-medium">
          <span>© {new Date().getFullYear()} AFK Master</span>
          <span className="w-1 h-1 rounded-full bg-zinc-700" />
          <Link to="/" className="hover:text-primary transition-colors">
            Privacy Policy
          </Link>
          <Link to="/" className="hover:text-primary transition-colors">
            Terms of Service
          </Link>
        </div>
      </div>

      {/* Right Side - Form Container */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center p-6 sm:p-12 relative z-10">
        {/* Mobile Logo */}
        <div className="absolute top-6 left-6 lg:hidden">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-linear-to-br from-primary to-secondary rounded-lg">
              <Gamepad2 className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-white">AFK MASTER</span>
          </div>
        </div>

        <div className="w-full max-w-105 space-y-8 animate-[fadeIn_0.5s_ease-out]">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-bold tracking-tight text-white">
              {title}
            </h2>
            <p className="text-zinc-400">{subtitle}</p>
          </div>

          {/* Glass Card */}
          <div className="bg-surface/40 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-2xl ring-1 ring-white/5 relative overflow-hidden">
            {/* Subtle Gradient Glow inside card */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/20 rounded-full blur-[60px] pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-secondary/20 rounded-full blur-[60px] pointer-events-none" />

            <div className="relative z-10 w-full">{children}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
