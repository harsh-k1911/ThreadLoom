"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export type AuthState = {
  error?: string;
  message?: string;
};

export async function signup(
  _prevState: AuthState,
  formData: FormData
): Promise<AuthState> {
  const businessName = formData.get("business_name")?.toString().trim();
  const whatsappNumber = formData.get("whatsapp_number")?.toString().trim();
  const email = formData.get("email")?.toString().trim();
  const password = formData.get("password")?.toString();

  if (!businessName || !whatsappNumber || !email || !password) {
    return { error: "All fields are required." };
  }

  if (password.length < 6) {
    return { error: "Password must be at least 6 characters." };
  }

  const supabase = await createClient();

  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        business_name: businessName,
        whatsapp_number: whatsappNumber,
      },
    },
  });

  if (authError) {
    return { error: authError.message };
  }

  if (!authData.user) {
    return { error: "Could not create account. Please try again." };
  }

  if (authData.session) {
    redirect("/dashboard");
  }

  return {
    message:
      "Account created. Check your email to confirm, then sign in.",
  };
}
