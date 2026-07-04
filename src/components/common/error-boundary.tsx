import * as React from "react";
import { reportLovableError } from "@/lib/lovable-error-reporting";

interface Props {
  fallback?: React.ReactNode | ((err: Error, reset: () => void) => React.ReactNode);
  onError?: (error: Error, info: React.ErrorInfo) => void;
  children: React.ReactNode;
}

interface State {
  error: Error | null;
}

/**
 * App-level error boundary placeholder.
 * Route-level errors are handled by TanStack Router's errorComponent;
 * use this for isolating widgets (charts, embeds) that may throw.
 */
export class ErrorBoundary extends React.Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    this.props.onError?.(error, info);
    reportLovableError(error, { boundary: "component_error_boundary" });
  }

  reset = () => this.setState({ error: null });

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    const { fallback } = this.props;
    if (typeof fallback === "function") return fallback(error, this.reset);
    if (fallback) return fallback;
    return (
      <div
        role="alert"
        className="rounded-xl border border-dashed bg-muted/20 p-6 text-center text-sm text-muted-foreground"
      >
        <p className="font-medium text-foreground">Something went wrong.</p>
        <p className="mt-1">{error.message}</p>
        <button
          onClick={this.reset}
          className="press mt-4 inline-flex items-center justify-center rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground"
        >
          Try again
        </button>
      </div>
    );
  }
}
