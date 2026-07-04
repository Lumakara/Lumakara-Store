import { Link } from "@tanstack/react-router";
import { ArrowLeft, Sparkles, ShieldCheck, Zap, HeartHandshake } from "lucide-react";
import type { ReactNode } from "react";

export function AuthLayout({
  title,
  subtitle,
  eyebrow,
  children,
  footer,
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <div className="grid min-h-dvh lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        {/* Illustration side — desktop only */}
        <aside
          className="relative hidden overflow-hidden lg:block"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.32 0.09 160) 0%, oklch(0.24 0.07 165) 50%, oklch(0.16 0.05 168) 100%)",
          }}
        >
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-24 h-[28rem] w-[28rem] rounded-full bg-white/5 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 opacity-40 [background:radial-gradient(circle_at_20%_20%,#ffffff20_0%,transparent_50%),radial-gradient(circle_at_80%_60%,#ffffff10_0%,transparent_50%)]" />

          <div className="relative flex h-full flex-col justify-between p-12 text-white">
            <Link
              to="/"
              className="press inline-flex items-center gap-2 text-sm font-medium text-white/80 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Lumakara
            </Link>

            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-widest backdrop-blur">
                <Sparkles className="h-3 w-3" />
                Lumakara Store
              </div>
              <h2 className="mt-4 max-w-md text-balance text-4xl font-semibold tracking-tighter">
                Premium digital products, crafted with care.
              </h2>
              <p className="mt-3 max-w-md text-sm text-white/80">
                Join thousands of makers who ship faster with our curated toolkits, design systems,
                and expert services.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  { icon: Zap, label: "Instant delivery" },
                  { icon: ShieldCheck, label: "Secure payments" },
                  { icon: HeartHandshake, label: "Human support" },
                  { icon: Sparkles, label: "Lifetime updates" },
                ].map((f) => (
                  <div
                    key={f.label}
                    className="flex items-center gap-2 rounded-2xl bg-white/5 px-3 py-2 text-sm backdrop-blur"
                  >
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10">
                      <f.icon className="h-4 w-4" />
                    </span>
                    <span className="font-medium">{f.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs text-white/70">
              <div className="flex -space-x-2">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-7 w-7 rounded-full border-2 border-white/60 bg-white/20 backdrop-blur"
                  />
                ))}
              </div>
              <span>Trusted by 12,400+ builders worldwide</span>
            </div>
          </div>
        </aside>

        {/* Form side */}
        <main className="flex flex-col">
          {/* Mobile top bar */}
          <div className="flex items-center justify-between px-5 pt-5 lg:hidden">
            <Link
              to="/"
              className="press inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              Home
            </Link>
            <Link to="/" className="text-sm font-semibold tracking-tight">
              Lumakara
            </Link>
          </div>

          <div className="flex flex-1 items-center justify-center px-5 py-10 sm:px-10">
            <div className="w-full max-w-md animate-[fade-in_0.4s_var(--ease-apple)]">
              {eyebrow && (
                <div className="text-xs font-semibold uppercase tracking-widest text-primary/80">
                  {eyebrow}
                </div>
              )}
              <h1 className="mt-2 text-3xl font-semibold tracking-tighter sm:text-4xl">{title}</h1>
              {subtitle && <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>}

              <div className="mt-8">{children}</div>

              {footer && <div className="mt-8 text-center text-sm">{footer}</div>}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export function GoogleButton({
  onClick,
  label = "Continue with Google",
  disabled,
}: {
  onClick?: () => void;
  label?: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="press flex h-11 w-full items-center justify-center gap-2.5 rounded-full border border-input bg-background text-sm font-semibold shadow-sm transition-colors hover:bg-secondary disabled:opacity-50"
    >
      <GoogleIcon />
      {label}
    </button>
  );
}

export function GoogleIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
      <path fill="none" d="M0 0h48v48H0z" />
    </svg>
  );
}
