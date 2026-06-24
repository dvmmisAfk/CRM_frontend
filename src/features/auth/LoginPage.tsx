import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Shield, Eye, EyeOff, Loader } from 'lucide-react'
import { authService } from '@/services/authService'
import { useAuth } from '@/hooks/useAuth'

const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  remember: z.boolean().optional(),
})

const totpSchema = z.object({
  code: z.string().length(6, 'Enter the 6-digit code from your authenticator app'),
})

type LoginForm = z.infer<typeof loginSchema>
type TotpForm = z.infer<typeof totpSchema>

export function LoginPage() {
  const { setUser } = useAuth()
  const navigate = useNavigate()
  const [showPw, setShowPw] = useState(false)
  const [step, setStep] = useState<'credentials' | 'totp'>('credentials')
  const [serverError, setServerError] = useState('')
  const [pendingEmail, setPendingEmail] = useState('')
  const [pendingPw, setPendingPw] = useState('')

  const loginForm = useForm<LoginForm>({ resolver: zodResolver(loginSchema) })
  const totpForm = useForm<TotpForm>({ resolver: zodResolver(totpSchema) })

  const onLogin = loginForm.handleSubmit(async ({ email, password }) => {
    setServerError('')
    try {
      const res = await authService.login({ email, password })
      setUser(res.user, res.access_token, res.refresh_token)
      navigate('/dashboard', { replace: true })
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Login failed. Check your credentials.'
      setServerError(msg)
    }
  })

  const onTotp = totpForm.handleSubmit(async ({ code }) => {
    setServerError('')
    try {
      const res = await authService.login({ email: pendingEmail, password: pendingPw, totp_code: code })
      setUser(res.user, res.access_token, res.refresh_token)
      navigate('/dashboard', { replace: true })
    } catch {
      totpForm.setError('code', { message: 'Invalid code. Try again.' })
    }
  })

  const inputClass = (hasError: boolean) =>
    `w-full px-3 py-2.5 text-[14px] border rounded-[6px] text-[#11202E] placeholder-[#CBD2D9] focus:outline-none transition-colors ${
      hasError ? 'border-[#D65A4A] focus:border-[#D65A4A]' : 'border-[#DDE1E7] focus:border-[#C9A227]'
    }`

  return (
    <div className="min-h-screen bg-[#F3F5F7] flex items-center justify-center px-4">
      <div className="w-full max-w-[400px]">
        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-10 h-10 bg-[#0B1F3A] rounded-[6px] flex items-center justify-center">
            <Shield size={20} className="text-[#C9A227]" strokeWidth={2.5} />
          </div>
          <div>
            <p className="font-display font-semibold text-[18px] text-[#0B1F3A] leading-none">BrokerCRM</p>
            <p className="text-[11px] text-[#64748B] mt-0.5">Insurance Brokerage Platform</p>
          </div>
        </div>

        <div className="bg-white rounded-[8px] shadow-[0_2px_12px_rgba(11,31,58,0.08)] p-8">
          {step === 'credentials' ? (
            <>
              <h1 className="font-display text-[22px] font-semibold text-[#0B1F3A] mb-1">Sign in</h1>
              <p className="text-[13px] text-[#64748B] mb-6">Enter your credentials to access the CRM.</p>

              <form onSubmit={onLogin} className="flex flex-col gap-4">
                <div>
                  <label className="block text-[12px] font-medium text-[#11202E] mb-1">Email address</label>
                  <input
                    type="email"
                    autoComplete="email"
                    placeholder="you@brokerage.com"
                    className={inputClass(!!loginForm.formState.errors.email)}
                    {...loginForm.register('email')}
                  />
                  {loginForm.formState.errors.email && (
                    <p className="text-[11px] text-[#D65A4A] mt-1">{loginForm.formState.errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-[12px] font-medium text-[#11202E] mb-1">Password</label>
                  <div className="relative">
                    <input
                      type={showPw ? 'text' : 'password'}
                      autoComplete="current-password"
                      placeholder="••••••••"
                      className={inputClass(!!loginForm.formState.errors.password)}
                      {...loginForm.register('password')}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPw(!showPw)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#CBD2D9] hover:text-[#64748B]"
                    >
                      {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                  {loginForm.formState.errors.password && (
                    <p className="text-[11px] text-[#D65A4A] mt-1">{loginForm.formState.errors.password.message}</p>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="w-3.5 h-3.5 accent-[#0B1F3A]" {...loginForm.register('remember')} />
                    <span className="text-[12px] text-[#64748B]">Remember me</span>
                  </label>
                  <button type="button" className="text-[12px] text-[#1F3A5F] hover:text-[#C9A227] transition-colors">
                    Forgot password?
                  </button>
                </div>

                {serverError && (
                  <div className="bg-[#FDECEA] border border-[#D65A4A]/20 rounded-[4px] px-3 py-2">
                    <p className="text-[12px] text-[#D65A4A]">{serverError}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loginForm.formState.isSubmitting}
                  className="w-full bg-[#0B1F3A] hover:bg-[#1F3A5F] disabled:opacity-60 text-white font-medium text-[14px] py-2.5 rounded-[6px] transition-colors flex items-center justify-center gap-2"
                >
                  {loginForm.formState.isSubmitting && <Loader size={14} className="animate-spin" />}
                  {loginForm.formState.isSubmitting ? 'Signing in…' : 'Sign in'}
                </button>
              </form>

              {/* Demo credentials hint */}
              <div className="mt-6 pt-5 border-t border-[#DDE1E7]">
                <p className="text-[11px] text-[#CBD2D9] font-medium mb-2 uppercase tracking-wider">Demo accounts</p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: 'Admin', email: 'sarah.chen@brokerage.com', pw: 'Admin1234!' },
                    { label: 'Broker', email: 'marcus.webb@brokerage.com', pw: 'Broker1234!' },
                    { label: 'Agent', email: 'priya.nair@brokerage.com', pw: 'Agent1234!' },
                    { label: 'Support', email: 'lisa.park@brokerage.com', pw: 'Support1234!' },
                  ].map((d) => (
                    <button
                      key={d.label}
                      type="button"
                      onClick={() => {
                        loginForm.setValue('email', d.email)
                        loginForm.setValue('password', d.pw)
                      }}
                      className="text-left px-2.5 py-1.5 rounded-[4px] border border-[#DDE1E7] hover:border-[#C9A227] text-[11px] transition-colors group"
                    >
                      <span className="font-medium text-[#0B1F3A] group-hover:text-[#C9A227] transition-colors">{d.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <>
              <h1 className="font-display text-[22px] font-semibold text-[#0B1F3A] mb-1">Two-factor auth</h1>
              <p className="text-[13px] text-[#64748B] mb-6">Enter the 6-digit code from your authenticator app.</p>

              <form onSubmit={onTotp} className="flex flex-col gap-4">
                <div>
                  <label className="block text-[12px] font-medium text-[#11202E] mb-1">Authentication code</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    placeholder="000000"
                    className={`${inputClass(!!totpForm.formState.errors.code)} font-mono text-center text-[20px] tracking-[0.4em]`}
                    {...totpForm.register('code')}
                  />
                  {totpForm.formState.errors.code && (
                    <p className="text-[11px] text-[#D65A4A] mt-1">{totpForm.formState.errors.code.message}</p>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={totpForm.formState.isSubmitting}
                  className="w-full bg-[#0B1F3A] hover:bg-[#1F3A5F] disabled:opacity-60 text-white font-medium text-[14px] py-2.5 rounded-[6px] transition-colors flex items-center justify-center gap-2"
                >
                  {totpForm.formState.isSubmitting && <Loader size={14} className="animate-spin" />}
                  Verify code
                </button>
                <button type="button" onClick={() => setStep('credentials')} className="text-[12px] text-[#64748B] hover:text-[#0B1F3A]">
                  ← Back to login
                </button>
              </form>
            </>
          )}
        </div>

        <p className="text-center text-[11px] text-[#CBD2D9] mt-6">
          © {new Date().getFullYear()} BrokerCRM. All rights reserved.
        </p>
      </div>
    </div>
  )
}
