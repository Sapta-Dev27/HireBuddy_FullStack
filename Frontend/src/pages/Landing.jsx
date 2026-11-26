import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bot,
  Brain,
  Briefcase,
  CheckCircle2,
  ChevronUp,
  FileText,
  Menu,
  Sparkles,
  Star,
  Target,
  X,
} from "lucide-react";

const features = [
  {
    icon: Bot,
    title: "AI Mock Interviews",
    description:
      "Practice realistic technical, HR, and project interviews tailored to your stack and experience.",
  },
  {
    icon: FileText,
    title: "Resume Analyzer",
    description:
      "Get ATS-focused scoring, actionable feedback, and clear suggestions to strengthen your resume.",
  },
  {
    icon: Sparkles,
    title: "Cover Letter Generator",
    description:
      "Create personalized, role-specific cover letters in seconds without sounding generic.",
  },
  {
    icon: Brain,
    title: "Interview Preparation",
    description:
      "Prepare with curated questions, structured talking points, and confidence-building practice.",
  },
  {
    icon: Briefcase,
    title: "Smart Job Matching",
    description:
      "Discover opportunities aligned with your skills, goals, and resume strengths.",
  },
  {
    icon: Target,
    title: "Resume vs Job Match",
    description:
      "Compare your resume against job descriptions to spot gaps and improve your fit.",
  },
];

const steps = [
  {
    number: "01",
    title: "Create your profile",
    description:
      "Sign up and add your resume so HireBuddy understands your skills and career goals.",
  },
  {
    number: "02",
    title: "Get AI-powered insights",
    description:
      "Analyze gaps, practice interviews, and generate tailored application materials instantly.",
  },
  {
    number: "03",
    title: "Apply with confidence",
    description:
      "Use smarter preparation and better documents to stand out in every application.",
  },
];

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Software Engineer",
    text: "The mock interview flow felt close to real interviews. It helped me structure answers and walk in prepared.",
  },
  {
    name: "Ananya Das",
    role: "Frontend Developer",
    text: "The resume analyzer gave me specific improvements instead of vague advice. My applications felt much stronger.",
  },
  {
    name: "Arjun Mehta",
    role: "Backend Developer",
    text: "I used to spend hours tailoring applications. HireBuddy made the process faster and way more focused.",
  },
];

const stats = [
  { value: 6, suffix: "+", label: "AI career tools" },
  { value: 100, suffix: "%", label: "ATS-focused insights" },
  { value: 24, suffix: "/7", label: "Practice anytime" },
];

const easeOut = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.96, y: 16 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: easeOut } },
};

function useActiveSection(ids) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

function AnimatedCounter({ value, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      setDisplay(value);
      return;
    }
    let frame;
    const duration = 1200;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, reduceMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

const NAV_ITEMS = [
  { id: "features", label: "Features" },
  { id: "how-it-works", label: "How it works" },
  { id: "testimonials", label: "Testimonials" },
];

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const activeSection = useActiveSection(NAV_ITEMS.map((n) => n.id));
  const reduceMotion = useReducedMotion();
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, mass: 0.2 });
  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(heroProgress, [0, 1], [0, reduceMotion ? 0 : 120]);
  const heroOpacity = useTransform(heroProgress, [0, 0.55], [1, reduceMotion ? 1 : 0.2]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      setShowTop(y > 500);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = reduceMotion ? "auto" : "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "";
    };
  }, [reduceMotion]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-950 text-slate-100">
      <motion.div
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-indigo-500 via-sky-400 to-indigo-400"
        style={{ scaleX: progressScaleX }}
      />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.18),transparent_35%),radial-gradient(circle_at_80%_20%,rgba(56,189,248,0.12),transparent_25%)]" />
        <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:72px_72px]" />
        <motion.div
          className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl"
          animate={reduceMotion ? undefined : { y: [0, 18, 0], scale: [1, 1.06, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[10%] top-[20%] h-56 w-56 rounded-full bg-sky-500/10 blur-3xl"
          animate={reduceMotion ? undefined : { y: [0, -20, 0], x: [0, 12, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <motion.nav
        initial={false}
        animate={{
          backgroundColor: scrolled ? "rgba(2, 6, 23, 0.85)" : "rgba(2, 6, 23, 0.55)",
          borderColor: scrolled ? "rgba(30, 41, 59, 0.9)" : "rgba(30, 41, 59, 0.5)",
        }}
        className="sticky top-0 z-50 border-b backdrop-blur-xl"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="group flex items-center gap-2" onClick={() => setMenuOpen(false)}>
            <motion.div
              whileHover={reduceMotion ? undefined : { rotate: 12, scale: 1.04 }}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300 ring-1 ring-indigo-500/30 transition-colors group-hover:bg-indigo-500/25"
            >
              <Sparkles className="h-5 w-5" />
            </motion.div>
            <span className="text-lg font-semibold tracking-tight text-white">HireBuddy</span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`relative rounded-lg px-3 py-2 text-sm transition-colors ${
                    isActive ? "text-white" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-lg bg-slate-800/80"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </a>
              );
            })}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              to="/login"
              className="rounded-lg px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-900 hover:text-white"
            >
              Log in
            </Link>
            <motion.div whileHover={reduceMotion ? undefined : { y: -1 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }}>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-500"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>

          <button
            type="button"
            className="rounded-lg p-2 text-slate-300 hover:bg-slate-900 md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-nav"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: easeOut }}
              className="overflow-hidden border-t border-slate-800 md:hidden"
            >
              <div className="flex flex-col gap-1 px-6 py-4">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`rounded-lg px-3 py-2.5 text-sm transition ${
                      activeSection === item.id ? "bg-slate-900 text-white" : "text-slate-300 hover:bg-slate-900/70 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
                <div className="mt-3 flex gap-3">
                  <Link
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    className="flex-1 rounded-lg border border-slate-700 px-4 py-2.5 text-center text-sm text-slate-200 transition hover:bg-slate-900"
                  >
                    Log in
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMenuOpen(false)}
                    className="flex-1 rounded-lg bg-indigo-600 px-4 py-2.5 text-center text-sm font-medium text-white transition hover:bg-indigo-500"
                  >
                    Get Started
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <main className="relative z-10">
        <section ref={heroRef} className="relative px-6 pb-20 pt-20 sm:pt-28 lg:pt-32">
          <motion.div style={{ y: heroY, opacity: heroOpacity }} className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-4xl text-center">
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, ease: easeOut }}
                className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm text-indigo-200"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-400" />
                </span>
                AI-powered career toolkit
              </motion.div>

              <motion.h1
                initial="hidden"
                animate="visible"
                variants={stagger}
                className="mt-8 text-4xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl"
              >
                <motion.span variants={fadeUp} className="block">
                  Land your next role with an
                </motion.span>
                <motion.span
                  variants={fadeUp}
                  className="mt-1 block bg-gradient-to-r from-indigo-400 via-sky-400 to-indigo-300 bg-[length:200%_auto] bg-clip-text text-transparent"
                  animate={reduceMotion ? undefined : { backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                >
                  AI career copilot
                </motion.span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: easeOut }}
                className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg"
              >
                HireBuddy helps you analyze resumes, prepare for interviews, craft tailored cover letters, and find better-fit jobs — all in one focused workspace.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3, ease: easeOut }}
                className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
              >
                <motion.div whileHover={reduceMotion ? undefined : { y: -2, scale: 1.01 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }} className="w-full sm:w-auto">
                  <Link
                    to="/register"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 py-3.5 text-sm font-medium text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-500 hover:shadow-indigo-500/30 sm:w-auto"
                  >
                    Start for free
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </motion.div>
                <motion.div whileHover={reduceMotion ? undefined : { y: -2 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }} className="w-full sm:w-auto">
                  <Link
                    to="/login"
                    className="inline-flex w-full items-center justify-center rounded-xl border border-slate-700 bg-slate-900/40 px-7 py-3.5 text-sm font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-900 sm:w-auto"
                  >
                    I already have an account
                  </Link>
                </motion.div>
              </motion.div>

              <motion.div
                initial="hidden"
                animate="visible"
                variants={stagger}
                className="mt-14 grid gap-4 sm:grid-cols-3"
              >
                {stats.map((stat) => (
                  <motion.div
                    key={stat.label}
                    variants={scaleIn}
                    whileHover={reduceMotion ? undefined : { y: -4, borderColor: "rgba(99,102,241,0.4)" }}
                    className="rounded-2xl border border-slate-800 bg-slate-900/40 px-6 py-5 backdrop-blur transition-colors"
                  >
                    <div className="text-3xl font-semibold text-white">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="mt-1 text-sm text-slate-400">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>

              <motion.a
                href="#features"
                onClick={(e) => handleNavClick(e, "features")}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.6 }}
                className="mt-14 inline-flex flex-col items-center gap-2 text-sm text-slate-500 transition hover:text-slate-300"
              >
                <span>Explore features</span>
                <motion.span
                  animate={reduceMotion ? undefined : { y: [0, 6, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                  className="flex h-8 w-5 items-start justify-center rounded-full border border-slate-700 p-1"
                >
                  <span className="h-1.5 w-1 rounded-full bg-slate-400" />
                </motion.span>
              </motion.a>
            </div>
          </motion.div>
        </section>

        <section id="features" className="scroll-mt-24 px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={stagger}
              className="mx-auto max-w-2xl text-center"
            >
              <motion.p variants={fadeUp} className="text-sm font-medium uppercase tracking-[0.2em] text-indigo-300">
                Features
              </motion.p>
              <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Everything you need to prepare, apply, and get hired
              </motion.h2>
              <motion.p variants={fadeUp} className="mt-4 text-base leading-7 text-slate-400">
                A focused set of AI tools designed to remove friction from your job search and interview prep.
              </motion.p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={stagger}
              className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
            >
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <motion.article
                    key={feature.title}
                    variants={scaleIn}
                    whileHover={reduceMotion ? undefined : { y: -6, transition: { duration: 0.25 } }}
                    className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/45 p-6 backdrop-blur transition-colors hover:border-indigo-500/40 hover:bg-slate-900/70"
                  >
                    <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-indigo-500/0 blur-2xl transition-colors duration-500 group-hover:bg-indigo-500/15" />
                    <motion.div
                      whileHover={reduceMotion ? undefined : { rotate: [0, -8, 8, 0] }}
                      transition={{ duration: 0.45 }}
                      className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/12 text-indigo-300 ring-1 ring-indigo-500/20 transition-colors group-hover:bg-indigo-500/20 group-hover:text-indigo-200"
                    >
                      <Icon className="h-5 w-5" />
                    </motion.div>
                    <h3 className="relative mt-5 text-lg font-semibold text-white">{feature.title}</h3>
                    <p className="relative mt-2 text-sm leading-6 text-slate-400">{feature.description}</p>
                  </motion.article>
                );
              })}
            </motion.div>
          </div>
        </section>

        <section id="how-it-works" className="scroll-mt-24 border-y border-slate-800/80 bg-slate-900/20 px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={stagger}
              >
                <motion.p variants={fadeUp} className="text-sm font-medium uppercase tracking-[0.2em] text-indigo-300">
                  How it works
                </motion.p>
                <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  A simple workflow built for momentum
                </motion.h2>
                <motion.p variants={fadeUp} className="mt-4 max-w-xl text-base leading-7 text-slate-400">
                  No cluttered dashboards or guesswork. Move from preparation to application with clear, practical steps.
                </motion.p>

                <motion.div
                  variants={fadeUp}
                  className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/50 p-6 transition-colors hover:border-slate-700"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-500/10">
                      <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                    </div>
                    <div>
                      <p className="font-medium text-white">Built for candidates and recruiters</p>
                      <p className="mt-1 text-sm leading-6 text-slate-400">
                        Candidates get AI prep tools, while recruiters can manage jobs and evaluate applicants in the same platform.
                      </p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={stagger}
                className="relative grid gap-4"
              >
                <div className="absolute bottom-6 left-6 top-6 hidden w-px bg-gradient-to-b from-indigo-500/40 via-indigo-500/20 to-transparent sm:block" />
                {steps.map((step) => (
                  <motion.div
                    key={step.number}
                    variants={fadeUp}
                    whileHover={reduceMotion ? undefined : { x: 4 }}
                    className="group relative flex gap-5 rounded-2xl border border-slate-800 bg-slate-950/40 p-6 transition-colors hover:border-indigo-500/30 hover:bg-slate-950/70"
                  >
                    <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-500/12 text-sm font-semibold text-indigo-300 ring-1 ring-indigo-500/20 transition-colors group-hover:bg-indigo-500/20 group-hover:text-indigo-200">
                      {step.number}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-400">{step.description}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        <section id="testimonials" className="scroll-mt-24 px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={stagger}
              className="mx-auto max-w-2xl text-center"
            >
              <motion.p variants={fadeUp} className="text-sm font-medium uppercase tracking-[0.2em] text-indigo-300">
                Testimonials
              </motion.p>
              <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Trusted by job seekers leveling up their career
              </motion.h2>
              <motion.p variants={fadeUp} className="mt-4 text-base leading-7 text-slate-400">
                Real outcomes come from better preparation. Here’s what users value most.
              </motion.p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={stagger}
              className="mt-14 grid gap-6 md:grid-cols-3"
            >
              {testimonials.map((testimonial) => (
                <motion.blockquote
                  key={testimonial.name}
                  variants={scaleIn}
                  whileHover={reduceMotion ? undefined : { y: -6, transition: { duration: 0.25 } }}
                  className="group rounded-2xl border border-slate-800 bg-slate-900/45 p-6 transition-colors hover:border-slate-700 hover:bg-slate-900/70"
                >
                  <div className="flex gap-1 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <motion.span
                        key={i}
                        initial={reduceMotion ? false : { opacity: 0, scale: 0.5 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + i * 0.05, duration: 0.25 }}
                      >
                        <Star className="h-4 w-4 fill-current" />
                      </motion.span>
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-6 text-slate-300">“{testimonial.text}”</p>
                  <footer className="mt-6 flex items-center gap-3 border-t border-slate-800 pt-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500/30 to-sky-500/20 text-sm font-semibold text-indigo-200 ring-1 ring-indigo-500/20">
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div>
                      <p className="font-medium text-white">{testimonial.name}</p>
                      <p className="text-sm text-slate-400">{testimonial.role}</p>
                    </div>
                  </footer>
                </motion.blockquote>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="px-6 pb-20 sm:pb-24">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: easeOut }}
              className="relative overflow-hidden rounded-3xl border border-indigo-500/20 bg-gradient-to-r from-indigo-600/20 via-slate-900 to-sky-600/10 p-8 sm:p-12"
            >
              <motion.div
                className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-indigo-500/20 blur-3xl"
                animate={reduceMotion ? undefined : { scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-sky-500/10 blur-3xl" />
              <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <p className="text-sm font-medium uppercase tracking-[0.2em] text-indigo-200">Ready to get started?</p>
                  <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    Turn job search stress into a clear plan.
                  </h2>
                  <p className="mt-4 text-base leading-7 text-slate-300">
                    Build stronger applications, practice with purpose, and move into interviews prepared.
                  </p>
                </div>
                <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                  <motion.div whileHover={reduceMotion ? undefined : { y: -2 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }}>
                    <Link
                      to="/register"
                      className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-medium text-slate-950 transition hover:bg-slate-100 sm:w-auto"
                    >
                      Create free account
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </motion.div>
                  <motion.div whileHover={reduceMotion ? undefined : { y: -2 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }}>
                    <Link
                      to="/login"
                      className="inline-flex w-full items-center justify-center rounded-xl border border-slate-600 bg-slate-950/30 px-6 py-3 text-sm font-medium text-white transition hover:bg-slate-900/60 sm:w-auto"
                    >
                      Log in
                    </Link>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-slate-800/80 px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link to="/" className="inline-flex items-center gap-2 text-white">
              <Sparkles className="h-4 w-4 text-indigo-300" />
              <span className="font-semibold">HireBuddy</span>
            </Link>
            <p className="mt-2 text-sm text-slate-400">AI-powered tools for smarter career moves.</p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-400">
            <a href="#features" onClick={(e) => handleNavClick(e, "features")} className="transition hover:text-white">Features</a>
            <a href="#how-it-works" onClick={(e) => handleNavClick(e, "how-it-works")} className="transition hover:text-white">How it works</a>
            <Link to="/login" className="transition hover:text-white">Log in</Link>
            <Link to="/register" className="transition hover:text-white">Sign up</Link>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-7xl border-t border-slate-800/80 pt-6 text-sm text-slate-500">
          © {new Date().getFullYear()} HireBuddy. All rights reserved.
        </div>
      </footer>

      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }}
            whileHover={reduceMotion ? undefined : { y: -2 }}
            whileTap={reduceMotion ? undefined : { scale: 0.95 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-slate-700 bg-slate-900/90 text-slate-200 shadow-lg backdrop-blur transition hover:border-indigo-500/50 hover:text-white"
            aria-label="Back to top"
          >
            <ChevronUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
