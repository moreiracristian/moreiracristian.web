import { neon } from "@neondatabase/serverless";

export const sql = neon(process.env.POSTGRES_URL!);

export type ContactMessage = {
  id: number;
  name: string;
  email: string;
  message: string;
  created_at: string;
};

export type Subscriber = {
  id: number;
  email: string;
  created_at: string;
};

export async function getContactMessages(): Promise<ContactMessage[]> {
  const rows = await sql`
    SELECT id, name, email, message, created_at
    FROM contacts
    ORDER BY created_at DESC
  `;
  return rows as ContactMessage[];
}

export async function getSubscribers(): Promise<Subscriber[]> {
  const rows = await sql`
    SELECT id, email, created_at
    FROM subscribers
    ORDER BY created_at DESC
  `;
  return rows as Subscriber[];
}
