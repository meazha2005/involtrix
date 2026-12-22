import { redirect } from "next/navigation";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";
import { getAdminFromCookies } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const admin = await getAdminFromCookies();
  if (!admin) {
    redirect("/admin/login");
  }

  return (
    <AdminDashboardClient
      admin={{
        id: admin.id,
        username: admin.username,
        displayName: admin.displayName,
        role: admin.role,
      }}
    />
  );
}
