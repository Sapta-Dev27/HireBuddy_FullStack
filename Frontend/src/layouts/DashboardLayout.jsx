import { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  FileText,
  MessageSquare,
  BookOpen,
  Briefcase,
  CheckSquare,
  LogOut,
  Menu,
  X,
  Moon,
  Sun,
  PlusCircle,
  Users,
  Sparkles,
  Search,
  GitBranch,
  UserPlus,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export const DashboardLayout = ({ children, role }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e) => {
      setIsDesktop(e.matches);
      setIsSidebarOpen(e.matches);
    };
    setIsDesktop(mq.matches);
    setIsSidebarOpen(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const candidateNavItems = [
    { label: 'Dashboard', path: '/candidate/dashboard', icon: LayoutDashboard },
    { label: 'Mock Interview', path: '/candidate/mock-interview', icon: MessageSquare },
    { label: 'Resume Analyzer', path: '/candidate/resume-analyzer', icon: FileText },
    { label: 'Cover Letter', path: '/candidate/cover-letter', icon: Sparkles },
    { label: 'Interview Prep', path: '/candidate/interview-prep', icon: BookOpen },
    { label: 'Job Match', path: '/candidate/job-match', icon: Search },
    { label: 'New Jobs', path: '/candidate/jobs', icon: Briefcase },
    { label: 'Applied Jobs', path: '/candidate/applied-jobs', icon: CheckSquare },
    { label: 'Jobs Scraper', path: '/candidate/job-scraper', icon: Search },
    { label: 'Referral Agent', path: '/candidate/referral-agent', icon: UserPlus },
  ];

  const recruiterNavItems = [
    { label: 'Dashboard', path: '/recruiter/dashboard', icon: LayoutDashboard },
    { label: 'Post Job', path: '/recruiter/post-job', icon: PlusCircle },
    { label: 'Manage Jobs', path: '/recruiter/manage-jobs', icon: Briefcase },
    { label: 'Applicants', path: '/recruiter/applicants', icon: Users },
    { label: 'Github Agent', path: '/recruiter/github-agent', icon: GitBranch },
  ];

  const navItems = role === 'candidate' ? candidateNavItems : recruiterNavItems;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const closeSidebarOnMobile = () => {
    if (!isDesktop) setIsSidebarOpen(false);
  };

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="border-b border-slate-200 p-5 dark:border-slate-700">
        <div className="mb-5 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3" onClick={closeSidebarOnMobile}>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/20">
              <Briefcase className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold tracking-tight text-slate-900 dark:text-white">HireBuddy</h2>
              <p className="text-xs capitalize text-slate-500 dark:text-slate-400">{role}</p>
            </div>
          </Link>
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="rounded-xl bg-slate-50 px-3 py-2.5 dark:bg-slate-900/60">
          <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Signed in as</p>
          <p className="mt-0.5 truncate text-sm font-medium text-slate-900 dark:text-white">{user?.email}</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={closeSidebarOnMobile}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all ${
                isActive
                  ? 'bg-blue-50 font-medium text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-700/60 dark:hover:text-white'
              }`}
            >
              <Icon className={`h-5 w-5 shrink-0 ${isActive ? 'text-blue-600 dark:text-blue-400' : ''}`} />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="space-y-1 border-t border-slate-200 p-3 dark:border-slate-700">
        <button
          onClick={toggleTheme}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-700/60"
        >
          {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
          <span>{theme === 'light' ? 'Dark' : 'Light'} mode</span>
        </button>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
        >
          <LogOut className="h-5 w-5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950">
      {/* Mobile overlay */}
      <AnimatePresence>
        {isSidebarOpen && !isDesktop && (
          <motion.button
            type="button"
            aria-label="Close sidebar overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <AnimatePresence initial={false}>
        {isSidebarOpen && (
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="fixed inset-y-0 left-0 z-50 w-[280px] border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
          >
            {sidebar}
          </motion.aside>
        )}
      </AnimatePresence>

      <div className={`flex min-h-screen flex-col transition-[padding] duration-200 ${isSidebarOpen && isDesktop ? 'lg:pl-[280px]' : ''}`}>
        <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-900/80">
          <div className="flex items-center justify-between px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsSidebarOpen((open) => !open)}
                className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                aria-label="Toggle sidebar"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="hidden sm:block">
                <p className="text-sm font-medium text-slate-900 dark:text-white">
                  {role === 'candidate' ? 'Candidate workspace' : 'Recruiter workspace'}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">HireBuddy</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-medium text-slate-900 dark:text-white">{user?.name}</p>
                <p className="text-xs capitalize text-slate-500 dark:text-slate-400">{role}</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-sm font-semibold text-white">
                {user?.name?.charAt(0)?.toUpperCase() || 'U'}
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
};