import { redirect } from "next/navigation";
import { Login } from "@/components/admin/Login";
import { authConfigured, isAdmin } from "@/lib/server/auth";
import { databaseConfigured } from "@/lib/server/db";
export const dynamic = "force-dynamic";
export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  return (
    <Login
      configured={authConfigured() && databaseConfigured()}
      development={process.env.NODE_ENV === "development"}
    />
  );
}
