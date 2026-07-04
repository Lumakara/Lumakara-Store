import { useEffect, useState } from "react";
import { WifiOff } from "lucide-react";
import { t } from "@/lib/i18n";

export function OfflineBanner() {
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const update = () => setOffline(!navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  if (!offline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-x-3 top-3 z-[70] mx-auto max-w-sm rounded-full border border-border/60 bg-background/95 px-4 py-2 shadow-lg backdrop-blur-xl animate-[fade-up_0.25s_var(--ease-out-expo)]"
    >
      <div className="flex items-center gap-2 text-xs text-foreground">
        <WifiOff className="h-3.5 w-3.5 text-muted-foreground" />
        <span className="font-medium">{t("offline.title")}</span>
        <span className="truncate text-muted-foreground">— {t("offline.body")}</span>
      </div>
    </div>
  );
}
