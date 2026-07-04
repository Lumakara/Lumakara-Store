import { LifeBuoy } from "lucide-react";
import { toast } from "sonner";

export function SupportFab() {
  return (
    <button
      onClick={() =>
        toast("Support is a tap away", {
          description: "Our team responds in under 5 minutes.",
        })
      }
      className="press fixed bottom-24 right-4 z-40 flex items-center gap-2 rounded-full bg-brand-800 px-4 py-3 text-sm font-medium text-brand-50 shadow-xl shadow-brand-800/20 hover:bg-brand-900 sm:bottom-6 dark:bg-brand-100 dark:text-brand-900"
      aria-label="Contact support"
    >
      <LifeBuoy className="h-4 w-4" />
      <span className="hidden sm:inline">Support</span>
    </button>
  );
}
