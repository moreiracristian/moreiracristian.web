import type { Metadata } from "next";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getContactMessages, getSubscribers } from "@/lib/db";
import AdminInbox from "./AdminInbox";
import AdminLogin from "./AdminLogin";

export const metadata: Metadata = {
  title: "Mensajes | Admin",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();

  if (!authenticated) {
    return <AdminLogin />;
  }

  const [contacts, subscribers] = await Promise.all([
    getContactMessages(),
    getSubscribers(),
  ]);

  return <AdminInbox contacts={contacts} subscribers={subscribers} />;
}
