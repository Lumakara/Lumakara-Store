import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Mail,
  Lock,
  User as UserIcon,
  AtSign,
  Loader2,
  ArrowRight,
  CheckCircle2,
  Globe,
  Languages,
} from "lucide-react";
import { toast } from "sonner";

import { AuthLayout, GoogleButton } from "@/components/auth-layout";
import { FloatingInput, PasswordInput } from "@/components/floating-input";
import { Button } from "@/components/ui/button";
import { hydrateAuth, signUp, signInWithGoogle, useAuth } from "@/lib/auth-store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/register")({
  component: RegisterPage,
  head: () => ({
    meta: [
      { title: "Create account — Lumakara Store" },
      { name: "description", content: "Create your Lumakara Store account." },
      { property: "og:title", content: "Create account — Lumakara Store" },
      { property: "og:description", content: "Create your Lumakara Store account." },
      { name: "robots", content: "noindex" },
    ],
  }),
});

const countries = [
  { code: "ID", label: "Indonesia" },
  { code: "SG", label: "Singapore" },
  { code: "MY", label: "Malaysia" },
  { code: "PH", label: "Philippines" },
  { code: "US", label: "United States" },
  { code: "GB", label: "United Kingdom" },
  { code: "AU", label: "Australia" },
  { code: "JP", label: "Japan" },
];

function RegisterPage() {
  const navigate = useNavigate();
  const { user, hydrated } = useAuth();

  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [country, setCountry] = useState("ID");
  const [language, setLanguage] = useState<"en" | "id">("en");
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => hydrateAuth(), []);
  useEffect(() => {
    if (hydrated && user) navigate({ to: "/profile", replace: true });
  }, [hydrated, user, navigate]);

  const validate = () => {
    const e: typeof errors = {};
    if (!fullName.trim() || fullName.trim().length < 2) e.fullName = "Enter your full name";
    if (!username.trim()) e.username = "Username required";
    else if (!/^[a-zA-Z0-9_]{3,20}$/.test(username.trim()))
      e.username = "3–20 chars: letters, numbers, underscore";
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) e.email = "Enter a valid email";
    if (password.length < 8) e.password = "Minimum 8 characters";
    if (confirm !== password) e.confirm = "Passwords don't match";
    if (!terms) e.terms = "Please accept the terms";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate() || loading) return;
    setLoading(true);
    try {
      await signUp({
        fullName: fullName.trim(),
        username: username.trim(),
        email: email.trim(),
        password,
        country,
        language,
      });
      setSuccess(true);
      toast.success("Account created", { description: "Welcome to Lumakara!" });
      setTimeout(() => navigate({ to: "/profile", replace: true }), 700);
    } catch {
      toast.error("Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const onGoogle = async () => {
    setGoogleLoading(true);
    try {
      await signInWithGoogle();
      toast.success("Account created with Google");
      navigate({ to: "/profile", replace: true });
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="Get started"
      title="Create your account"
      subtitle="Join 12,400+ makers shipping with Lumakara."
      footer={
        <>
          <span className="text-muted-foreground">Already have an account? </span>
          <Link to="/login" className="font-semibold text-primary hover:underline story-link">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <FloatingInput
            label="Full name"
            autoComplete="name"
            icon={<UserIcon className="h-4 w-4" />}
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              if (errors.fullName) setErrors({ ...errors, fullName: undefined });
            }}
            error={errors.fullName}
          />
          <FloatingInput
            label="Username"
            autoComplete="username"
            icon={<AtSign className="h-4 w-4" />}
            value={username}
            onChange={(e) => {
              setUsername(e.target.value.replace(/\s+/g, ""));
              if (errors.username) setErrors({ ...errors, username: undefined });
            }}
            error={errors.username}
          />
        </div>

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
          autoComplete="new-password"
          icon={<Lock className="h-4 w-4" />}
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (errors.password) setErrors({ ...errors, password: undefined });
          }}
          error={errors.password}
          showStrength
          showChecklist
        />

        <PasswordInput
          label="Confirm password"
          autoComplete="new-password"
          icon={<Lock className="h-4 w-4" />}
          value={confirm}
          onChange={(e) => {
            setConfirm(e.target.value);
            if (errors.confirm) setErrors({ ...errors, confirm: undefined });
          }}
          error={errors.confirm}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="relative">
            <Globe className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              aria-label="Country"
              className="h-14 w-full appearance-none rounded-2xl border border-input bg-background px-10 pr-4 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
            >
              {countries.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div className="relative">
            <Languages className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as "en" | "id")}
              aria-label="Language"
              className="h-14 w-full appearance-none rounded-2xl border border-input bg-background px-10 pr-4 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
            >
              <option value="en">English</option>
              <option value="id">Bahasa Indonesia</option>
            </select>
          </div>
        </div>

        <label className="press inline-flex cursor-pointer items-start gap-2 text-sm">
          <input
            type="checkbox"
            checked={terms}
            onChange={(e) => {
              setTerms(e.target.checked);
              if (errors.terms) setErrors({ ...errors, terms: undefined });
            }}
            className="peer sr-only"
          />
          <span
            className={cn(
              "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border border-input transition-all peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground",
              errors.terms && "border-destructive",
            )}
          >
            {terms && <CheckCircle2 className="h-3.5 w-3.5" />}
          </span>
          <span className="text-muted-foreground">
            I agree to the{" "}
            <span className="font-medium text-foreground underline decoration-dotted underline-offset-2">
              Terms of Service
            </span>{" "}
            and{" "}
            <span className="font-medium text-foreground underline decoration-dotted underline-offset-2">
              Privacy Policy
            </span>
            .
          </span>
        </label>
        {errors.terms && <p className="-mt-2 text-xs text-destructive">{errors.terms}</p>}

        <Button
          type="submit"
          disabled={loading || success}
          className="press h-11 w-full rounded-full"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Creating account…
            </>
          ) : success ? (
            <>
              <CheckCircle2 className="h-4 w-4" /> Account created
            </>
          ) : (
            <>
              Create account <ArrowRight className="h-4 w-4" />
            </>
          )}
        </Button>

        <div className="relative py-2">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-border" />
          </div>
          <span className="relative mx-auto flex w-fit bg-background px-3 text-xs text-muted-foreground">
            or sign up with
          </span>
        </div>
        <GoogleButton onClick={onGoogle} disabled={googleLoading} label="Sign up with Google" />
      </form>
    </AuthLayout>
  );
}
