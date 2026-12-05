import { redirect } from "next/navigation";

// /login is the canonical sign-in route. Keep this API-style URL working for
// links that point at /auth/login.
export default function AuthLoginPage() {
  redirect("/login");
}
