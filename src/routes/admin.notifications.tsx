import { createFileRoute } from "@tanstack/react-router";
import { makeSimpleModule } from "@/components/admin/admin-module";

const Component = makeSimpleModule({
  title: 'Notifications',
  description: 'In-app, promotional, and system notifications with targeting.',
  primaryAction: 'New notification',
  stats: [
    { label: "Total", value: "—", hint: "Placeholder" },
    { label: "Active", value: "—", hint: "Placeholder" },
    { label: "Scheduled", value: "—", hint: "Placeholder" },
    { label: "Archived", value: "—", hint: "Placeholder" },
  ],
  sections: [
    {
      title: "Configuration",
      description: "Placeholders wired for backend integration.",
      items: [
        { label: "Primary settings", hint: "General configuration" },
        { label: "Access & visibility", hint: "Who can see this module" },
        { label: "Scheduling & automation", hint: "Trigger rules and timing" },
        { label: "Notifications", hint: "Alert customers and staff" },
      ],
    },
    {
      title: "Integration hooks",
      description: "Ready-to-wire endpoints.",
      items: [
        { label: "REST endpoint", badge: "GET/POST" },
        { label: "Webhook receiver", badge: "POST" },
        { label: "Export placeholder", badge: "CSV/JSON" },
      ],
    },
  ],
});

export const Route = createFileRoute('/admin/notifications')({
  component: Component,
});
