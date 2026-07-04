import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";
import { t } from "@/lib/i18n";

type BIPEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

const DISMISS_KEY = "lumakara-install-dismissed";

export function InstallPrompt() {
  const [evt, setEvt] = useState<BIPEvent | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.localStorage.getItem(DISMISS_KEY)) return;

    const onPrompt = (e: Event) => {
      e.preventDefault();
      setEvt(e as BIPEvent);
      // small delay so it doesn't fight page transitions
      setTimeout(() => setVisible(true), 800);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  if (!visible || !evt) return null;

  return (
    <div
      role="dialog"
      aria-label={t("install.title")}
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-md rounded-2xl border border-border/60 bg-background/95 p-4 shadow-lg backdrop-blur-xl animate-[fade-up_0.3s_var(--ease-out-expo)] md:bottom-4 md:right-4 md:left-auto md:mx-0"
    >
      <div className="flex items-start gap-3">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
          <Download className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-foreground">{t("install.title")}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">{t("install.body")}</p>
          <div className="mt-3 flex gap-2">
            <button
              onClick={async () => {
                await evt.prompt();
                setVisible(false);
              }}
              className="press inline-flex items-center rounded-full bg-primary px-4 py-1.5 text-xs font-medium text-primary-foreground"
            >
              {t("install.cta")}
            </button>
            <button
              onClick={() => {
                window.localStorage.setItem(DISMISS_KEY, "1");
                setVisible(false);
              }}
              className="press inline-flex items-center rounded-full border border-input px-4 py-1.5 text-xs font-medium text-foreground"
            >
              {t("install.dismiss")}
            </button>
          </div>
        </div>
        <button
          aria-label="Close"
          onClick={() => setVisible(false)}
          className="press -mr-1 -mt-1 rounded-full p-1 text-muted-foreground hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
