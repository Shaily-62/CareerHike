import { Link } from "react-router-dom";
import {
  ArrowRight,
  Sparkles,
  FileText,
  Target,
  BriefcaseBusiness,
  Check,
  ChevronRight,
} from "lucide-react";

import Button from "../components/ui/Button";
import ThemeToggle from "../components/ui/ThemeToggle";

const features = [
  {
    icon: FileText,
    title: "Create a resume you’re proud of",
    description:
      "Build a polished resume with flexible sections, beautiful templates and a live preview.",
    color: "bg-[var(--highlight)]",
  },
  {
    icon: Target,
    title: "Know where your resume stands",
    description:
      "Compare your resume with a job description and understand matching skills and areas to improve.",
    color: "bg-[var(--success)]",
  },
  {
    icon: BriefcaseBusiness,
    title: "Keep your job search organized",
    description:
      "Explore opportunities and track your applications from one calm, organized workspace.",
    color: "bg-[var(--highlight)]",
  },
];

function Navbar() {
  return (
    <nav className="sticky top-0 z-20 border-b border-[var(--border)] bg-[var(--background)]/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/logo.png"
            alt="CareerHike"
            className="h-10 w-auto object-contain"
          />
          <span className="text-lg font-bold tracking-tight">CareerHike</span>
        </Link>

        <div className="hidden items-center gap-8 text-sm text-[var(--text-secondary)] md:flex">
          <a href="#features" className="hover:text-[var(--primary)]">
            Features
          </a>
          <a href="#how-it-works" className="hover:text-[var(--primary)]">
            How it works
          </a>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          <Link
            to="/login"
            className="hidden rounded-xl px-4 py-3 text-sm font-semibold hover:bg-[var(--surface)] sm:inline-flex"
          >
            Log in
          </Link>

          <Button as={Link} to="/signup" className="px-4 py-2.5">
            Get started
          </Button>
        </div>
      </div>
    </nav>
  );
}

function HeroPreview() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="absolute -left-8 top-12 h-32 w-32 rounded-full bg-[var(--success)] opacity-70 blur-3xl" />
      <div className="absolute -right-8 bottom-8 h-36 w-36 rounded-full bg-[var(--highlight)] opacity-80 blur-3xl" />

      <div className="relative rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl shadow-[var(--text-primary)]/5 sm:p-6">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
          <div>
            <p className="text-xs text-[var(--text-secondary)]">
              YOUR CAREER SPACE
            </p>
            <h3 className="mt-1 font-semibold">My dashboard</h3>
          </div>

          <div className="rounded-xl bg-[var(--success)] p-2">
            <Sparkles size={18} />
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-[var(--background)] p-4">
            <p className="text-xs text-[var(--text-secondary)]">Resume</p>
            <p className="mt-2 text-lg font-bold">Your story</p>
            <div className="mt-3 h-2 rounded-full bg-[var(--border)]">
              <div className="h-2 w-3/4 rounded-full bg-[var(--primary)]" />
            </div>
          </div>

          <div className="rounded-2xl bg-[var(--background)] p-4">
            <p className="text-xs text-[var(--text-secondary)]">Job search</p>
            <p className="mt-2 text-lg font-bold">Your next step</p>
            <p className="mt-3 text-xs text-[var(--text-secondary)]">
              Explore opportunities
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-[var(--border)] p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[var(--highlight)] p-3">
              <FileText size={20} />
            </div>
            <div>
              <p className="text-sm font-semibold">Resume insights</p>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Find ways to make your resume stronger
              </p>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            {["Skills aligned with the role", "Suggestions to improve"].map(
              (item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-xs text-[var(--text-secondary)]"
                >
                  <Check size={15} className="text-[var(--primary)]" />
                  {item}
                </div>
              ),
            )}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between rounded-2xl bg-[var(--success)]/60 p-4">
          <div>
            <p className="text-sm font-semibold">One step at a time</p>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Your career journey, organized.
            </p>
          </div>
          <ArrowRight size={20} />
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--text-primary)]">
      <Navbar />

      {/* Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 md:grid-cols-2 md:py-24">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-medium">
            <Sparkles size={15} className="text-[var(--primary)]" />A little
            more clarity for your career
          </div>

          <h1 className="mt-7 max-w-xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Your career journey,
            <span className="text-[var(--primary)]"> one step at a time.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-[var(--text-secondary)] sm:text-lg">
            Create a resume that tells your story, discover opportunities that
            fit, and keep your career goals moving forward.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button as={Link} to="/signup">
              Get started for free
              <ArrowRight size={17} />
            </Button>

            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--surface)]"
            >
              Explore features
              <ChevronRight size={17} />
            </a>
          </div>

          <p className="mt-5 text-xs text-[var(--text-secondary)]">
            A friendly space to prepare for your next opportunity.
          </p>
        </div>

        <HeroPreview />
      </section>

      {/* Features */}
      <section
        id="features"
        className="border-y border-[var(--border)] bg-[var(--surface)]/60"
      >
        <div className="mx-auto max-w-7xl px-5 py-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold text-[var(--primary)]">
              YOUR CAREER TOOLKIT
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Everything you need to move forward
            </h2>
            <p className="mt-4 leading-7 text-[var(--text-secondary)]">
              Less searching through scattered tools. More focus on building the
              career you want.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.title}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-transform hover:-translate-y-1"
                >
                  <div
                    className={`inline-flex rounded-2xl p-3 ${feature.color}`}
                  >
                    <Icon size={22} />
                  </div>

                  <h3 className="mt-5 text-lg font-semibold">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-5 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-[var(--primary)]">
            SIMPLE BY DESIGN
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Start small. Keep growing.
          </h2>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {[
            [
              "01",
              "Build your profile",
              "Bring your education, skills and experience together.",
            ],
            [
              "02",
              "Prepare your resume",
              "Create a resume and tailor it to the roles you want.",
            ],
            [
              "03",
              "Take your next step",
              "Explore jobs and keep track of your applications.",
            ],
          ].map(([number, title, description]) => (
            <div key={number} className="flex gap-4">
              <span className="text-sm font-bold text-[var(--primary)]">
                {number}
              </span>
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-5 pb-20">
        <div className="mx-auto max-w-7xl rounded-3xl bg-[var(--highlight)] px-6 py-14 text-center sm:px-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Your next chapter starts here.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-[var(--text-secondary)]">
            Take the first step toward your next opportunity with CareerHike.
          </p>
          <div className="mt-7">
            <Button as={Link} to="/signup">
              Create your account
              <ArrowRight size={17} />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--border)]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-7 sm:flex-row sm:items-center sm:justify-between">
          <Link to="/" className="flex items-center gap-2">
            <img src="/logo.png" alt="" className="h-8 w-auto" />
            <span className="font-bold">CareerHike</span>
          </Link>

          <p className="text-xs text-[var(--text-secondary)]">
            A little progress, every day.
          </p>

          <p className="text-xs text-[var(--text-secondary)]">
            © {new Date().getFullYear()} CareerHike
          </p>
        </div>
      </footer>
    </main>
  );
}
