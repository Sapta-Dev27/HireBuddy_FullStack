import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogIn, Mail, Lock, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const userData = await login(email, password);
      navigate(
        userData.role === 'candidate'
          ? '/candidate/dashboard'
          : '/recruiter/dashboard'
      );
    } catch (err) {
      setError(err?.response?.data?.message || 'Invalid credentials. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10 sm:px-6">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.16),transparent_35%),radial-gradient(circle_at_80%_20%,rgba(56,189,248,0.1),transparent_25%)]" />
        <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:72px_72px]" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-5xl items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid w-full overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/60 shadow-2xl backdrop-blur-xl lg:grid-cols-2"
        >
          <div className="hidden flex-col justify-between border-r border-slate-800 bg-gradient-to-br from-indigo-600/15 via-slate-900 to-slate-950 p-10 lg:flex">
            <div>
              <Link to="/" className="inline-flex items-center gap-2 text-white">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300 ring-1 ring-indigo-500/30">
                  <Sparkles className="h-5 w-5" />
                </div>
                <span className="text-lg font-semibold tracking-tight">HireBuddy</span>
              </Link>
              <h2 className="mt-10 text-4xl font-semibold leading-tight text-white">
                Welcome back to your AI career workspace.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-6 text-slate-400">
                Pick up where you left off — analyze resumes, prep for interviews, and track opportunities with clarity.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/40 p-5">
              <p className="text-sm font-medium text-white">One account, two experiences</p>
              <p className="mt-2 text-sm text-slate-400">
                Candidates and recruiters are automatically routed to the right dashboard after sign in.
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-10">
            <div className="mb-8">
              <Link to="/" className="inline-flex items-center gap-2 text-white lg:hidden">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300 ring-1 ring-indigo-500/30">
                  <Sparkles className="h-4 w-4" />
                </div>
                <span className="font-semibold">HireBuddy</span>
              </Link>
              <h1 className="mt-6 text-3xl font-semibold tracking-tight text-white lg:mt-0">
                Sign in
              </h1>
              <p className="mt-2 text-sm text-slate-400">
                Enter your credentials to access your account.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300" htmlFor="email">
                  Email address
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-12"
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300" htmlFor="password">
                  Password
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-12"
                    autoComplete="current-password"
                    required
                  />
                </div>
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
                  role="alert"
                >
                  {error}
                </motion.div>
              )}

              <Button type="submit" className="w-full" isLoading={isLoading}>
                <LogIn className="h-5 w-5" />
                Sign in
              </Button>
            </form>

            <p className="mt-8 text-center text-sm text-slate-400">
              Don&apos;t have an account?{' '}
              <Link
                to="/register"
                className="font-medium text-indigo-400 transition hover:text-indigo-300"
              >
                Create one
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};