import type { Metadata } from "next";
import { isAdminRequest } from "@/lib/admin-auth";
import { AdminApp } from "@/components/admin/AdminApp";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const authed = await isAdminRequest();
  return <AdminApp initialAuthed={authed} />;
}
