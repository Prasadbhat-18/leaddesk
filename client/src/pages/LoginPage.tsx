import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Lock, Mail, LogIn, KeyRound, AlertCircle, ShieldCheck } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { Toast } from '../components/common/Toast';

const loginSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid admin email' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
});

type LoginFormInputs = z.infer<typeof loginSchema>;

export const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const from = (location.state as any)?.from?.pathname || '/admin';

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginFormInputs>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: 'admin@leaddesk.com',
      password: 'AdminPassword123!',
    },
  });

  const onSubmit = async (data: LoginFormInputs) => {
    setSubmitting(true);
    setErrorMsg(null);
    try {
      await login(data.email, data.password);
      navigate(from, { replace: true });
    } catch (err: any) {
      setErrorMsg(err.response?.data?.message || 'Authentication failed. Please check credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemoCredentials = () => {
    setValue('email', 'admin@leaddesk.com');
    setValue('password', 'AdminPassword123!');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full glass-panel rounded-3xl p-8 sm:p-10 shadow-2xl border border-slate-200/80 dark:border-slate-800 space-y-6 relative overflow-hidden">
        
        {/* Top Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-tr from-brand-600 to-cyan-500 text-white flex items-center justify-center shadow-lg shadow-brand-500/25 mb-4">
            <Lock className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Administrator Portal
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Sign in to access the LeadDesk Mini dashboard & pipeline analytics.
          </p>
        </div>

        {/* Global Error Banner */}
        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/80 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs font-medium flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          
          {/* Email */}
          <div>
            <label htmlFor="login-email" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Admin Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Mail className="w-4 h-4" />
              </div>
              <input
                id="login-email"
                type="email"
                {...register('email')}
                placeholder="admin@leaddesk.com"
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border ${
                  errors.email ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-300 dark:border-slate-700 focus:border-brand-500'
                } text-slate-900 dark:text-white text-sm outline-none transition-all`}
              />
            </div>
            {errors.email && (
              <p className="mt-1 text-xs text-rose-500">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label htmlFor="login-password" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <KeyRound className="w-4 h-4" />
              </div>
              <input
                id="login-password"
                type="password"
                {...register('password')}
                placeholder="••••••••••••"
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border ${
                  errors.password ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-300 dark:border-slate-700 focus:border-brand-500'
                } text-slate-900 dark:text-white text-sm outline-none transition-all`}
              />
            </div>
            {errors.password && (
              <p className="mt-1 text-xs text-rose-500">{errors.password.message}</p>
            )}
          </div>

          {/* Submit */}
          <button
            id="login-submit-btn"
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-700 hover:to-brand-600 text-white font-bold text-sm shadow-md shadow-brand-500/25 disabled:opacity-60 transition-all duration-300"
          >
            {submitting ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <LogIn className="w-4 h-4" />
                <span>Authenticate Session</span>
              </>
            )}
          </button>

        </form>

        {/* Demo Credentials Box */}
        <div className="p-4 rounded-xl bg-brand-50/80 dark:bg-slate-800/80 border border-brand-200/80 dark:border-slate-700/80 text-xs space-y-2">
          <div className="flex items-center justify-between font-semibold text-slate-800 dark:text-slate-200">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-brand-600 dark:text-brand-400" />
              Default Admin Credentials
            </span>
            <button
              onClick={fillDemoCredentials}
              className="text-brand-600 dark:text-brand-400 underline hover:text-brand-700 font-bold"
            >
              Fill Demo
            </button>
          </div>
          <div className="font-mono text-[11px] text-slate-600 dark:text-slate-400 space-y-0.5">
            <p>Email: <span className="text-slate-900 dark:text-slate-200 font-semibold">admin@leaddesk.com</span></p>
            <p>Password: <span className="text-slate-900 dark:text-slate-200 font-semibold">AdminPassword123!</span></p>
          </div>
        </div>

      </div>
    </div>
  );
};
