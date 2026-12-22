import { redirect } from "next/navigation";
import { AdminLoginClient } from "@/components/AdminLoginClient";
import { getAdminFromCookies } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const admin = await getAdminFromCookies();
  if (admin) {
    redirect("/admin");
  }
  return <AdminLoginClient />;
}
