import { redirect } from "next/navigation";

// The sign-in form lives on /register as a tab. Keep this stable URL working
// for links that point at the API-style /auth/login path.
export default function AuthLoginPage() {
  redirect("/register?mode=login");
}
