import { createFileRoute, Link, useNavigate, useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Mail, Lock, Loader2, ArrowRight, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

import { AuthLayout, GoogleButton } from "@/components/auth-layout";
import { FloatingInput, PasswordInput } from "@/components/floating-input";
import { Button } from "@/components/ui/button";
import { useAuth, signIn, signInWithGoogle, hydrateAuth } from "@/lib/auth-store";

export const Route = createFileRoute("/login")({
  component: LoginPage,
  head: () => ({
    meta: [
      { title: "Sign in — Lumakara Store" },
      { name: "description", content: "Sign in to your Lumakara Store account." },
      { property: "og:title", content: "Sign in — Lumakara Store" },
      { property: "og:description", content: "Sign in to your Lumakara Store account." },
      { name: "robots", content: "noindex" },
    ],
  }),
});

function LoginPage() {
  const navigate = useNavigate();
  const router = useRouter();
  const { user, hydrated } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState<{ email?: string; password?: string; form?: string }>({});
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => hydrateAuth(), []);
  useEffect(() => {
    if (hydrated && user) navigate({ to: "/profile", replace: true });
  }, [hydrated, user, navigate]);

  const validate = () => {
    const e: typeof errors = {};
    if (!email.trim()) e.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(email.trim())) e.email = "Enter a valid email";
    if (!password) e.password = "Password is required";
    else if (password.length < 6) e.password = "At least 6 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate() || loading) return;
    setLoading(true);
    try {
      await signIn(email.trim(), password);
      setSuccess(true);
      toast.success("Welcome back", { description: email });
      setTimeout(() => {
        router.invalidate();
        navigate({ to: "/profile", replace: true });
      }, 500);
    } catch {
      setErrors({ form: "Something went wrong. Please try again." });
      toast.error("Sign-in failed");
    } finally {
      setLoading(false);
    }
  };

  const onGoogle = async () => {
    setGoogleLoading(true);
    try {
      await signInWithGoogle();
      toast.success("Signed in with Google");
      navigate({ to: "/profile", replace: true });
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="Welcome back"
      title="Sign in to Lumakara"
      subtitle="Access your library, orders, and services in one place."
      footer={
        <>
          <span className="text-muted-foreground">New to Lumakara? </span>
          <Link to="/register" className="font-semibold text-primary hover:underline story-link">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <FloatingInput
          label="Email address"
          type="email"
          autoComplete="email"
          icon={<Mail className="h-4 w-4" />}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors({ ...errors, email: undefined });
          }}
          error={errors.email}
        />
        <PasswordInput
          label="Password"
          autoComplete="current-password"
          icon={<Lock className="h-4 w-4" />}
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (errors.password) setErrors({ ...errors, password: undefined });
          }}
          error={errors.password}
        />

        <div className="flex items-center justify-between text-sm">
          <label className="press inline-flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="peer sr-only"
            />
            <span className="grid h-5 w-5 place-items-center rounded-md border border-input transition-all peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground">
              {remember && <CheckCircle2 className="h-3.5 w-3.5" />}
            </span>
            <span className="text-muted-foreground">Remember me</span>
          </label>
          <Link
            to="/forgot-password"
            className="text-sm font-medium text-primary hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        {errors.form && (
          <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-3 text-xs text-destructive animate-[fade-in_0.2s_var(--ease-apple)]">
            {errors.form}
          </div>
        )}

        <Button
          type="submit"
          disabled={loading || success}
          className="press h-11 w-full rounded-full"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Signing in…
            </>
          ) : success ? (
            <>
              <CheckCircle2 className="h-4 w-4" /> Signed in
            </>
          ) : (
            <>
              Sign in <ArrowRight className="h-4 w-4" />
            </>
          )}
        </Button>

        <div className="relative py-2">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-border" />
          </div>
          <span className="relative mx-auto flex w-fit bg-background px-3 text-xs text-muted-foreground">
            or continue with
          </span>
        </div>

        <GoogleButton onClick={onGoogle} disabled={googleLoading} />

        <div className="pt-2 text-center">
          <Link to="/" className="text-xs text-muted-foreground hover:text-foreground">
            Continue as guest →
          </Link>
        </div>

        <p className="pt-2 text-center text-[11px] text-muted-foreground">
          By continuing you agree to our{" "}
          <span className="underline decoration-dotted underline-offset-2">Terms</span> and{" "}
          <span className="underline decoration-dotted underline-offset-2">Privacy Policy</span>.
        </p>
      </form>
    </AuthLayout>
  );
}
