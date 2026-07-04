/**
 * Reusable async-state helpers for consistent loading / success / empty / error.
 *
 * Use with any async data source. Feature code pattern:
 *
 *   const state = useAsync(() => productsService.list(), []);
 *   return renderAsync(state, {
 *     loading: <InlineLoader />,
 *     empty:   <EmptyState .../>,
 *     error:   (e, retry) => <ErrorState error={e} onRetry={retry} />,
 *     success: (items) => <ProductGrid items={items} />,
 *   });
 */

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { AsyncState } from "@/types";

export function useAsync<T>(
  fn: () => Promise<T>,
  deps: unknown[] = [],
): AsyncState<T> & { refetch: () => void } {
  const [state, setState] = useState<AsyncState<T>>({ status: "idle" });
  const mounted = useRef(true);

  const run = useCallback(() => {
    setState({ status: "loading" });
    fn()
      .then((data) => mounted.current && setState({ status: "success", data }))
      .catch(
        (err: unknown) =>
          mounted.current &&
          setState({
            status: "error",
            error: err instanceof Error ? err.message : "Something went wrong",
          }),
      );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    mounted.current = true;
    run();
    return () => {
      mounted.current = false;
    };
  }, [run]);

  return { ...state, refetch: run };
}

export function renderAsync<T>(
  state: AsyncState<T>,
  ui: {
    loading: ReactNode;
    error: (error: string, retry?: () => void) => ReactNode;
    empty: ReactNode;
    success: (data: T) => ReactNode;
    isEmpty?: (data: T) => boolean;
  },
  retry?: () => void,
): ReactNode {
  if (state.status === "loading" || state.status === "idle") return ui.loading;
  if (state.status === "error") return ui.error(state.error ?? "Unknown error", retry);
  const data = state.data as T;
  const isEmpty =
    ui.isEmpty?.(data) ??
    (Array.isArray(data) ? data.length === 0 : data == null);
  if (isEmpty) return ui.empty;
  return ui.success(data);
}
