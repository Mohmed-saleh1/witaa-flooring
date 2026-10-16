import type { Metadata } from "next";
import { SettingsEditor } from "@/components/admin/editors";
import { getSettingsAdmin } from "@/lib/queries";
import { ar } from "@/lib/text";

export const metadata: Metadata = { title: "الإعدادات", robots: { index: false } };

export default async function SettingsPage() {
  const settings = await getSettingsAdmin();
  return (
    <div>
      <h1 className="mb-8 text-3xl font-medium">الإعدادات</h1>
      <SettingsEditor
        values={{
          whatsappNumber: settings?.whatsappNumber ?? "",
          contactEmail: settings?.contactEmail ?? "",
          contactPhone: settings?.contactPhone ?? "",
          deliveryNote: settings ? ar(settings.deliveryNote) : "",
          address: settings ? ar(settings.address) : "",
        }}
      />
    </div>
  );
}
