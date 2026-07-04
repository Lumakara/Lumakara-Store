import { forwardRef, useId, useState, type InputHTMLAttributes, type ReactNode } from "react";
import { Eye, EyeOff, Check, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { passwordStrength } from "@/lib/auth-store";

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  hint?: string;
  icon?: ReactNode;
};

export const FloatingInput = forwardRef<HTMLInputElement, FieldProps>(function FloatingInput(
  { label, error, hint, icon, className, id, ...props },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const invalid = !!error;

  return (
    <div className="w-full">
      <div
        className={cn(
          "group relative rounded-2xl border bg-background transition-all",
          invalid
            ? "border-destructive/60 focus-within:border-destructive focus-within:ring-2 focus-within:ring-destructive/20"
            : "border-input focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20",
        )}
      >
        {icon && (
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground">
            {icon}
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          placeholder=" "
          aria-invalid={invalid || undefined}
          aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
          className={cn(
            "peer h-14 w-full bg-transparent px-4 pt-5 pb-1 text-sm outline-none placeholder:text-transparent disabled:opacity-60",
            icon && "pl-10",
            className,
          )}
          {...props}
        />
        <label
          htmlFor={inputId}
          className={cn(
            "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 origin-left text-sm text-muted-foreground transition-all",
            icon && "left-10",
            "peer-focus:top-2.5 peer-focus:translate-y-0 peer-focus:scale-90 peer-focus:font-medium",
            "peer-[:not(:placeholder-shown)]:top-2.5 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:scale-90 peer-[:not(:placeholder-shown)]:font-medium",
            invalid && "peer-focus:text-destructive peer-[:not(:placeholder-shown)]:text-destructive",
          )}
          style={{ transitionTimingFunction: "var(--ease-apple)", transitionDuration: "200ms" }}
        >
          {label}
        </label>
      </div>
      {error ? (
        <p
          id={`${inputId}-error`}
          className="mt-1.5 flex items-center gap-1 text-xs text-destructive animate-[fade-in_0.2s_var(--ease-apple)]"
        >
          <X className="h-3 w-3" />
          {error}
        </p>
      ) : hint ? (
        <p id={`${inputId}-hint`} className="mt-1.5 text-xs text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  );
});

type PasswordProps = Omit<FieldProps, "type"> & {
  showStrength?: boolean;
  showChecklist?: boolean;
  value?: string;
};

export const PasswordInput = forwardRef<HTMLInputElement, PasswordProps>(function PasswordInput(
  { showStrength, showChecklist, value = "", label = "Password", ...rest },
  ref,
) {
  const [visible, setVisible] = useState(false);
  const strength = passwordStrength(String(value));
  const strengthTone = [
    "bg-destructive",
    "bg-destructive/70",
    "bg-warning",
    "bg-emerald-500",
    "bg-emerald-600",
  ][strength.score];

  const checks = [
    { label: "At least 8 characters", ok: String(value).length >= 8 },
    { label: "Upper & lowercase letter", ok: /[A-Z]/.test(String(value)) && /[a-z]/.test(String(value)) },
    { label: "A number", ok: /\d/.test(String(value)) },
    { label: "A symbol", ok: /[^A-Za-z0-9]/.test(String(value)) },
  ];

  return (
    <div className="w-full">
      <div className="relative">
        <FloatingInput
          ref={ref}
          label={label}
          type={visible ? "text" : "password"}
          value={value}
          {...rest}
        />
        <button
          type="button"
          aria-label={visible ? "Hide password" : "Show password"}
          onClick={() => setVisible((v) => !v)}
          className="press absolute right-2 top-2 grid h-10 w-10 place-items-center rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground"
        >
          <span
            key={String(visible)}
            className="animate-[scale-in_0.15s_var(--ease-apple)]"
          >
            {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </span>
        </button>
      </div>

      {showStrength && value && (
        <div className="mt-2">
          <div className="flex gap-1">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={cn(
                  "h-1.5 flex-1 rounded-full transition-all duration-300",
                  i < strength.score ? strengthTone : "bg-secondary",
                )}
                style={{ transitionTimingFunction: "var(--ease-apple)" }}
              />
            ))}
          </div>
          <div className="mt-1 text-xs text-muted-foreground">
            Strength: <span className="font-semibold text-foreground">{strength.label}</span>
          </div>
        </div>
      )}

      {showChecklist && (
        <ul className="mt-3 space-y-1">
          {checks.map((c) => (
            <li
              key={c.label}
              className={cn(
                "flex items-center gap-1.5 text-xs transition-colors",
                c.ok ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground",
              )}
            >
              <span
                className={cn(
                  "grid h-4 w-4 place-items-center rounded-full transition-all",
                  c.ok ? "bg-emerald-500/15" : "bg-secondary",
                )}
              >
                {c.ok ? <Check className="h-3 w-3" /> : <X className="h-3 w-3 opacity-50" />}
              </span>
              {c.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
});
