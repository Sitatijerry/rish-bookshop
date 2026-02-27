// actions/auth.ts
"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/server";  // adjust path if needed

// Helper to get client in actions
async function getSupabase() {
  return await createClient();
}

// Sign Up (email + password)
export async function signUp(email: string, password: string) {
  const supabase = await getSupabase();

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/dashboard`,  // where to go after confirm
    },
  });

  if (error) {
    return { error: error.message };
  }

  // If email confirmation is on (default), user needs to confirm
  if (data.session === null) {
    return { success: "Check your email to confirm!" };
  }

  // If auto-confirm off or instant, session exists
  redirect("/dashboard");
}

// Sign In
export async function signIn(email: string, password: string) {
  const supabase = await getSupabase();

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { error: error.message };
  }

  redirect("/dashboard");
}

// Sign Out
export async function signOut() {
  const supabase = await getSupabase();

  const { error } = await supabase.auth.signOut();

  if (error) {
    console.error("Sign out error:", error);
  }

  redirect("/");  // or "/sign-in"
}

// Reset Password (send reset email)
export async function resetPassword(email: string) {
  const supabase = await getSupabase();

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/reset`,  // page to update password
  });

  if (error) {
    return { error: error.message };
  }

  return { success: "Password reset email sent! Check your inbox." };
}