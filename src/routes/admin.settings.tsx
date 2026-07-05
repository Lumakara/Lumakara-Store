import { createFileRoute } from "@tanstack/react-router";
import { AdminPageHeader } from "@/components/admin/admin-primitives";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/admin/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Store settings"
        description="Business information, currencies, timezone, and store defaults."
        actions={<Button size="sm" onClick={() => toast.success("Changes saved", { description: "Demo mode — settings are not persisted." })}>Save changes</Button>}
      />

      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="p-5">
          <h2 className="text-sm font-semibold">Store information</h2>
          <div className="mt-4 space-y-3">
            <Field label="Store name" defaultValue="Lumakara Store" />
            <Field label="Legal entity" defaultValue="PT Lumakara Digital" />
            <Field label="Support email" defaultValue="support@lumakara.id" />
            <Field label="Support phone" defaultValue="+62 812 0000 0000" />
          </div>
        </Card>

        <Card className="p-5">
          <h2 className="text-sm font-semibold">Localization</h2>
          <div className="mt-4 space-y-3">
            <Field label="Default currency" defaultValue="IDR (Rupiah)" />
            <Field label="Default language" defaultValue="Bahasa Indonesia" />
            <Field label="Timezone" defaultValue="Asia/Jakarta (GMT+7)" />
            <Field label="Date format" defaultValue="DD MMM YYYY" />
          </div>
        </Card>

        <Card className="p-5 lg:col-span-2">
          <h2 className="text-sm font-semibold">Announcement bar</h2>
          <div className="mt-4 space-y-3">
            <div>
              <Label className="mb-1.5 block text-xs font-medium">Message</Label>
              <Textarea rows={2} placeholder="Free shipping on orders over Rp250.000" />
            </div>
            <div className="flex items-center justify-between rounded-lg border p-3">
              <div>
                <p className="text-sm font-medium">Show announcement bar</p>
                <p className="text-xs text-muted-foreground">
                  Displayed at the very top of every page.
                </p>
              </div>
              <Switch />
            </div>
            <div className="flex items-center justify-between rounded-lg border p-3">
              <div>
                <p className="text-sm font-medium">Maintenance mode</p>
                <p className="text-xs text-muted-foreground">
                  Temporarily disable storefront checkout.
                </p>
              </div>
              <Switch />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function Field({ label, defaultValue }: { label: string; defaultValue: string }) {
  return (
    <div>
      <Label className="mb-1.5 block text-xs font-medium">{label}</Label>
      <Input defaultValue={defaultValue} />
    </div>
  );
}
