import { useMemo, useState, type ReactNode } from "react";
import {
  Search,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Filter,
  Inbox,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { EmptyState } from "@/components/empty-state";

export type Column<T> = {
  key: keyof T | string;
  header: string;
  render?: (row: T) => ReactNode;
  sortable?: boolean;
  className?: string;
  align?: "left" | "right" | "center";
};

export function DataTable<T extends { id: string }>({
  rows,
  columns,
  searchable = true,
  bulkActions,
  pageSize = 8,
  emptyLabel = "No results",
}: {
  rows: T[];
  columns: Column<T>[];
  searchable?: boolean;
  bulkActions?: (selected: string[]) => ReactNode;
  pageSize?: number;
  emptyLabel?: string;
}) {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<{ key: string; dir: "asc" | "desc" } | null>(null);
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => {
    let out = rows;
    if (q.trim()) {
      const s = q.toLowerCase();
      out = out.filter((r) =>
        Object.values(r).some((v) =>
          String(v ?? "")
            .toLowerCase()
            .includes(s),
        ),
      );
    }
    if (sort) {
      out = [...out].sort((a, b) => {
        const av = (a as Record<string, unknown>)[sort.key];
        const bv = (b as Record<string, unknown>)[sort.key];
        if (av === bv) return 0;
        const cmp = (av as number | string) > (bv as number | string) ? 1 : -1;
        return sort.dir === "asc" ? cmp : -cmp;
      });
    }
    return out;
  }, [rows, q, sort]);

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pageRows = filtered.slice(page * pageSize, page * pageSize + pageSize);

  const toggleAll = () => {
    if (selected.size === pageRows.length) setSelected(new Set());
    else setSelected(new Set(pageRows.map((r) => r.id)));
  };
  const toggleOne = (id: string) => {
    const n = new Set(selected);
    if (n.has(id)) n.delete(id);
    else n.add(id);
    setSelected(n);
  };

  return (
    <Card className="overflow-hidden">
      {(searchable || bulkActions) && (
        <div className="flex flex-wrap items-center gap-2 border-b p-3">
          {searchable && (
            <div className="relative min-w-0 flex-1">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setPage(0);
                }}
                placeholder="Search…"
                className="h-9 pl-8 text-sm"
              />
            </div>
          )}
          <Button variant="outline" size="sm" className="gap-1.5">
            <Filter className="h-3.5 w-3.5" /> Filter
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5">
            <Download className="h-3.5 w-3.5" /> Export
          </Button>
          {selected.size > 0 && bulkActions && (
            <div className="ml-auto flex items-center gap-2 rounded-lg border bg-muted/50 px-2 py-1 text-xs">
              <span className="font-semibold">{selected.size} selected</span>
              {bulkActions([...selected])}
            </div>
          )}
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[0] text-sm">
          <thead className="border-b bg-muted/40 text-left">
            <tr>
              {bulkActions && (
                <th className="w-10 px-3 py-2">
                  <Checkbox
                    checked={pageRows.length > 0 && selected.size === pageRows.length}
                    onCheckedChange={toggleAll}
                    aria-label="Select all"
                  />
                </th>
              )}
              {columns.map((c) => (
                <th
                  key={String(c.key)}
                  className={cn(
                    "px-3 py-2 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground",
                    c.className,
                    c.align === "right" && "text-right",
                    c.align === "center" && "text-center",
                  )}
                >
                  {c.sortable ? (
                    <button
                      onClick={() =>
                        setSort((s) =>
                          s?.key === String(c.key)
                            ? { key: String(c.key), dir: s.dir === "asc" ? "desc" : "asc" }
                            : { key: String(c.key), dir: "asc" },
                        )
                      }
                      className="inline-flex items-center gap-1 hover:text-foreground"
                    >
                      {c.header}
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  ) : (
                    c.header
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageRows.length === 0 ? (
              <tr>
                <td colSpan={columns.length + (bulkActions ? 1 : 0)}>
                  <div className="p-6">
                    <EmptyState
                      icon={Inbox}
                      title={emptyLabel}
                      description="Try adjusting filters or search terms."
                    />
                  </div>
                </td>
              </tr>
            ) : (
              pageRows.map((row) => (
                <tr
                  key={row.id}
                  className="border-b transition-colors last:border-0 hover:bg-muted/30"
                >
                  {bulkActions && (
                    <td className="px-3 py-2">
                      <Checkbox
                        checked={selected.has(row.id)}
                        onCheckedChange={() => toggleOne(row.id)}
                        aria-label="Select row"
                      />
                    </td>
                  )}
                  {columns.map((c) => (
                    <td
                      key={String(c.key)}
                      className={cn(
                        "px-3 py-2 align-middle",
                        c.align === "right" && "text-right",
                        c.align === "center" && "text-center",
                        c.className,
                      )}
                    >
                      {c.render
                        ? c.render(row)
                        : String((row as Record<string, unknown>)[c.key as string] ?? "")}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {filtered.length > pageSize && (
        <div className="flex items-center justify-between gap-2 border-t px-3 py-2 text-xs text-muted-foreground">
          <span>
            Showing {page * pageSize + 1}–{Math.min((page + 1) * pageSize, filtered.length)} of{" "}
            {filtered.length}
          </span>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              disabled={page === 0}
              onClick={() => setPage((p) => p - 1)}
              aria-label="Previous"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="tabular-nums">
              {page + 1} / {pages}
            </span>
            <Button
              variant="ghost"
              size="icon"
              disabled={page + 1 >= pages}
              onClick={() => setPage((p) => p + 1)}
              aria-label="Next"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}
