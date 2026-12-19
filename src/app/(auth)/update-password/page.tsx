import { redirect } from "next/navigation";
import { siteConfig } from "@/config/site";
import { UpdatePasswordForm } from "@/features/auth/components/update-password-form";
import { getSession } from "@/features/auth/auth.guards";

export const metadata = {
  title: "New Password",
};

export default async function UpdatePasswordPage() {
  // Solo se llega con la sesión temporal que crea el link de recuperación
  const session = await getSession();
  if (!session) redirect("/forgot-password");

  return (
    <div className="bg-black w-dvw h-dvh flex flex-col items-center pt-20 gap-10">
      <h1 className="dark text-6xl uppercase font-bold text-ring">
        {siteConfig.logo}
        {siteConfig.name}
      </h1>
      <div className="w-[75dvw] max-w-sm h-fit">
        <UpdatePasswordForm />
      </div>
    </div>
  );
}
