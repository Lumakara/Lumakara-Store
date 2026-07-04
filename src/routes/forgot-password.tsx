import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Loader2, ArrowRight, MailCheck, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

import { AuthLayout } from "@/components/auth-layout";
import { FloatingInput } from "@/components/floating-input";
import { Button } from "@/components/ui/button";
import { requestPasswordReset } from "@/lib/auth-store";

export const Route = createFileRoute("/forgot-password")({
  component: ForgotPasswordPage,
  head: () => ({
    meta: [
      { title: "Forgot password — Lumakara Store" },
      { name: "description", content: "Reset your Lumakara Store password." },
      { property: "og:title", content: "Forgot password — Lumakara Store" },
      { property: "og:description", content: "Reset your Lumakara Store password." },
      { name: "robots", content: "noindex" },
    ],
  }),
});

function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError("Enter a valid email");
      return;
    }
    setLoading(true);
    try {
      await requestPasswordReset(email.trim());
      setSent(true);
      toast.success("Reset link sent", { description: `Check ${email.trim()}` });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="Recovery"
      title={sent ? "Check your inbox" : "Forgot your password?"}
      subtitle={
        sent
          ? "We sent a reset link if the email is registered with us. It expires in 30 minutes."
          : "Enter your email and we'll send you a secure reset link."
      }
      footer={
        <Link
          to="/login"
          className="inline-flex items-center gap-1 font-semibold text-primary hover:underline story-link"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to sign in
        </Link>
      }
    >
      {sent ? (
        <div className="animate-[scale-in_0.3s_var(--ease-spring)] rounded-3xl border border-border bg-card p-6 text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <MailCheck className="h-6 w-6" />
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Sent to <span className="font-semibold text-foreground">{email}</span>
          </p>
          <div className="mt-6 flex flex-col gap-2">
            <Button
              variant="outline"
              onClick={() => setSent(false)}
              className="press w-full rounded-full"
            >
              Use a different email
            </Button>
            <button
              onClick={() => {
                setLoading(true);
                setTimeout(() => {
                  setLoading(false);
                  toast.success("Resent — check spam if you can't find it.");
                }, 800);
              }}
              disabled={loading}
              className="press text-xs font-medium text-primary hover:underline disabled:opacity-50"
            >
              {loading ? "Resending…" : "Didn't get it? Resend"}
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-4" noValidate>
          <FloatingInput
            label="Email address"
            type="email"
            autoComplete="email"
            icon={<Mail className="h-4 w-4" />}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError(undefined);
            }}
            error={error}
          />
          <Button
            type="submit"
            disabled={loading}
            className="press h-11 w-full rounded-full"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Sending…
              </>
            ) : (
              <>
                Send reset link <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>
        </form>
      )}
    </AuthLayout>
  );
}
