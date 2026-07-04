import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Lock, Loader2, CheckCircle2, ArrowRight } from "lucide-react";
import { toast } from "sonner";

import { AuthLayout } from "@/components/auth-layout";
import { PasswordInput } from "@/components/floating-input";
import { Button } from "@/components/ui/button";
import { updatePassword, passwordStrength } from "@/lib/auth-store";

export const Route = createFileRoute("/reset-password")({
  component: ResetPasswordPage,
  head: () => ({
    meta: [
      { title: "Reset password — Lumakara Store" },
      { name: "description", content: "Set a new password for your Lumakara account." },
      { property: "og:title", content: "Reset password — Lumakara Store" },
      { property: "og:description", content: "Set a new password for your Lumakara account." },
      { name: "robots", content: "noindex" },
    ],
  }),
});

function ResetPasswordPage() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<{ password?: string; confirm?: string }>({});
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [countdown, setCountdown] = useState(4);

  useEffect(() => {
    if (!done) return;
    if (countdown === 0) {
      navigate({ to: "/login", replace: true });
      return;
    }
    const id = window.setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => window.clearTimeout(id);
  }, [done, countdown, navigate]);

  const validate = () => {
    const e: typeof errors = {};
    const s = passwordStrength(password);
    if (password.length < 8) e.password = "At least 8 characters";
    else if (s.score < 2) e.password = "Choose a stronger password";
    if (confirm !== password) e.confirm = "Passwords don't match";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate() || loading) return;
    setLoading(true);
    try {
      await updatePassword(password);
      setDone(true);
      toast.success("Password updated");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="Recovery"
      title={done ? "Password updated" : "Set a new password"}
      subtitle={
        done
          ? "You can now sign in with your new password."
          : "Your new password will be encrypted and stored securely."
      }
      footer={
        <Link
          to="/login"
          className="inline-flex items-center gap-1 font-semibold text-primary hover:underline story-link"
        >
          Back to sign in
        </Link>
      }
    >
      {done ? (
        <div className="animate-[scale-in_0.3s_var(--ease-spring)] rounded-3xl border border-border bg-card p-6 text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Redirecting to sign-in in{" "}
            <span className="font-semibold text-foreground">{countdown}s</span>…
          </p>
          <Button
            onClick={() => navigate({ to: "/login" })}
            className="press mt-4 w-full rounded-full"
          >
            Continue to sign in <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-4" noValidate>
          <PasswordInput
            label="New password"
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
            label="Confirm new password"
            autoComplete="new-password"
            icon={<Lock className="h-4 w-4" />}
            value={confirm}
            onChange={(e) => {
              setConfirm(e.target.value);
              if (errors.confirm) setErrors({ ...errors, confirm: undefined });
            }}
            error={errors.confirm}
          />
          <Button
            type="submit"
            disabled={loading}
            className="press h-11 w-full rounded-full"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Updating…
              </>
            ) : (
              <>
                Update password <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>
        </form>
      )}
    </AuthLayout>
  );
}
