import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Paperclip, Send, ArrowLeft, User } from "lucide-react";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { cn } from "@/lib/utils";
import { tickets, type Ticket } from "@/lib/dashboard-data";

export const Route = createFileRoute("/dashboard/tickets/$id")({
  loader: ({ params }) => {
    const ticket = tickets.find((t) => t.id === params.id);
    if (!ticket) throw notFound();
    return { ticket };
  },
  component: TicketDetail,
  notFoundComponent: () => (
    <div className="py-12 text-center">
      <h1 className="text-xl font-semibold">Ticket not found</h1>
      <Button asChild className="mt-4">
        <Link to="/dashboard/tickets">Back to tickets</Link>
      </Button>
    </div>
  ),
});

function TicketDetail() {
  const { ticket } = Route.useLoaderData() as { ticket: Ticket };
  const [reply, setReply] = useState("");

  const submit = () => {
    if (!reply.trim()) return;
    setReply("");
    toast.success("Reply sent", { description: "Our team will get back within a few hours." });
  };

  return (
    <div className="space-y-5">
      <Breadcrumbs
        items={[
          { label: "Dashboard", to: "/dashboard" },
          { label: "Tickets", to: "/dashboard/tickets" },
          { label: ticket.id },
        ]}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <p className="font-mono text-xs text-muted-foreground">{ticket.id}</p>
            <Badge variant="secondary" className="capitalize">
              {ticket.status}
            </Badge>
          </div>
          <h1 className="mt-1 text-xl font-semibold tracking-tight">{ticket.subject}</h1>
          <p className="text-xs text-muted-foreground">
            {ticket.category} · Assigned to {ticket.assignee ?? "Support team"}
          </p>
        </div>
        <Button asChild variant="ghost">
          <Link to="/dashboard/tickets">
            <ArrowLeft className="h-4 w-4" /> All tickets
          </Link>
        </Button>
      </div>

      <Card className="overflow-hidden">
        <div className="border-b px-5 py-3 text-sm font-semibold">Conversation</div>
        <ul className="space-y-4 p-5">
          {ticket.messages.map((m, i) => (
            <li
              key={i}
              className={cn("flex gap-3", m.from === "you" && "flex-row-reverse text-right")}
            >
              <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-muted">
                <User className="h-4 w-4" />
              </div>
              <div
                className={cn(
                  "max-w-[80%] rounded-2xl px-4 py-2",
                  m.from === "you" ? "bg-primary text-primary-foreground" : "bg-muted",
                )}
              >
                <p className="text-sm">{m.body}</p>
                <p
                  className={cn(
                    "mt-1 text-[10px]",
                    m.from === "you" ? "text-primary-foreground/70" : "text-muted-foreground",
                  )}
                >
                  {new Date(m.at).toLocaleString(undefined, {
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <div className="border-t p-4">
          <Textarea
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            placeholder="Type your reply..."
            className="min-h-24 resize-none"
          />
          <div className="mt-3 flex items-center justify-between">
            <Button variant="ghost" size="sm">
              <Paperclip className="h-4 w-4" /> Attach
            </Button>
            <Button onClick={submit} disabled={!reply.trim()}>
              <Send className="h-4 w-4" /> Send reply
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
