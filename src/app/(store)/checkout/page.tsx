import { Checkout } from "@/features/checkout/components/checkout";
import { getSession } from "@/features/auth/auth.guards";

export const metadata = {
  title: "Checkout",
  robots: { index: false, follow: false },
};

export default async function CheckoutPage() {
  // La sesión decide si se muestra el paso de cuenta o el de finalizar
  const session = await getSession();

  return (
    <div>
      <Checkout userEmail={session?.user.email ?? null} />
    </div>
  );
}
