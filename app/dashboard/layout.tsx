// app/dashboard/layout.tsx
import { createClient } from "@/lib/server";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    redirect("/auth/sign-in");  // or "/" with message
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar or sidebar later */}
      <header className="p-4 bg-white shadow">
        <h1 className="text-xl font-bold">Your Library 📖</h1>
      </header>
      <main className="p-6">{children}</main>
    </div>
  );
}