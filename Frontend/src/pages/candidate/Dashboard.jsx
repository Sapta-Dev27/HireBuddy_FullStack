import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  MessageSquare,
  FileText,
  BookOpen,
  Briefcase,
  Mail,
  CheckCircle,
  ArrowUpRight,
} from "lucide-react";

import { Card } from "../../components/Card";
import { DashboardLayout } from "../../layouts/DashboardLayout";
import { dashboardService } from "../../services/dashboardService";
import { useAuth } from "../../context/AuthContext";

const STAT_STYLES = {
  blue: {
    icon: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    ring: "ring-blue-500/20",
  },
  green: {
    icon: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    ring: "ring-emerald-500/20",
  },
  purple: {
    icon: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
    ring: "ring-violet-500/20",
  },
  pink: {
    icon: "bg-pink-500/10 text-pink-600 dark:text-pink-400",
    ring: "ring-pink-500/20",
  },
  orange: {
    icon: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
    ring: "ring-orange-500/20",
  },
  teal: {
    icon: "bg-teal-500/10 text-teal-600 dark:text-teal-400",
    ring: "ring-teal-500/20",
  },
};

export const CandidateDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    mockInterviews: 0,
    resumeAnalysis: 0,
    interviewPrep: 0,
    coverLetters: 0,
    jobsApplied: 0,
    jobsShortlisted: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await dashboardService.fetchStats();
        if (res?.success && res?.data) {
          setStats((prev) => ({ ...prev, ...res.data }));
        }
      } catch (error) {
        console.log("Failed to fetch dashboard stats", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    { label: "Mock Interviews", value: stats.mockInterviews, icon: MessageSquare, color: "blue" },
    { label: "Resumes Analyzed", value: stats.resumeAnalysis, icon: FileText, color: "green" },
    { label: "Interview Prep", value: stats.interviewPrep, icon: BookOpen, color: "purple" },
    { label: "Cover Letters", value: stats.coverLetters, icon: Mail, color: "pink" },
    { label: "Jobs Applied", value: stats.jobsApplied, icon: Briefcase, color: "orange" },
    { label: "Shortlisted", value: stats.jobsShortlisted, icon: CheckCircle, color: "teal" },
  ];

  const totalActivity = statCards.reduce((sum, c) => sum + (Number(c.value) || 0), 0);
  const firstName = user?.name?.split(" ")[0] || "there";

  return (
    <DashboardLayout role="candidate">
      <div className="mx-auto max-w-7xl space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-blue-50/50 to-slate-50 p-6 shadow-sm dark:border-slate-700 dark:from-slate-800 dark:via-slate-800 dark:to-slate-900 sm:p-8"
        >
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Candidate dashboard</p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                Welcome back, {firstName}
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-400">
                Track your preparation progress and job search activity. Keep the momentum going.
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/80 px-5 py-4 backdrop-blur dark:border-slate-700 dark:bg-slate-900/50">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Total activity</p>
                <p className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">
                  {loading ? "—" : totalActivity}
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                <ArrowUpRight className="h-5 w-5" />
              </div>
            </div>
          </div>
        </motion.div>

        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Overview</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Your activity at a glance</p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {statCards.map((stat, index) => {
              const Icon = stat.icon;
              const style = STAT_STYLES[stat.color];
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card hover className="h-full">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{stat.label}</p>
                        <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
                          {loading ? (
                            <span className="inline-block h-9 w-16 animate-pulse rounded-md bg-slate-200 dark:bg-slate-700" />
                          ) : (
                            stat.value ?? 0
                          )}
                        </p>
                      </div>
                      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ring-1 ${style.icon} ${style.ring}`}>
                        <Icon className="h-6 w-6" />
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};