import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Download, FileText, Package, BookOpen, History, Search } from "lucide-react";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EmptyState } from "@/components/empty-state";
import { downloads } from "@/lib/dashboard-data";

export const Route = createFileRoute("/dashboard/downloads")({
  component: DownloadsPage,
});

function DownloadsPage() {
  const [q, setQ] = useState("");
  const list = downloads.filter((d) => d.product.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="space-y-5">
      <Breadcrumbs items={[{ label: "Dashboard", to: "/dashboard" }, { label: "Downloads" }]} />
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Download Center</h1>
        <p className="text-sm text-muted-foreground">
          All files for your purchased digital products.
        </p>
      </header>

      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search files"
          className="h-10 pl-9"
        />
      </div>

      {list.length === 0 ? (
        <EmptyState
          icon={Package}
          title="No files yet"
          description="Purchased products will appear here for instant download."
          action={
            <Button asChild>
              <Link to="/products">Browse products</Link>
            </Button>
          }
        />
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {list.map((d) => (
            <Card key={d.id} className="p-4 transition-all hover:shadow-md">
              <div className="flex items-start gap-3">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-100 to-brand-300 text-brand-800 dark:from-brand-800 dark:to-brand-900 dark:text-brand-100">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="line-clamp-1 text-sm font-semibold">{d.product}</p>
                    <Badge variant="secondary" className="text-[10px]">
                      {d.version}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {d.category} · {d.size} · Released {d.releasedAt}
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-[11px] text-muted-foreground">
                    <History className="h-3 w-3" /> {d.downloads} previous downloads
                  </p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button
                  size="sm"
                  onClick={() =>
                    toast.success("Preparing download", {
                      description: `${d.product} ${d.version}`,
                    })
                  }
                >
                  <Download className="h-4 w-4" /> Download
                </Button>
                <Button size="sm" variant="outline">
                  <History className="h-4 w-4" /> Changelog
                </Button>
                <Button size="sm" variant="outline">
                  <BookOpen className="h-4 w-4" /> Docs
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
