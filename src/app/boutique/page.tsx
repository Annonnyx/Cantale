import type { Metadata } from "next";
import { BoutiqueCouronnes } from "./shop-client";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Boutique",
  description:
    "Boutique Couronnes de CANTALE : cosmétiques et confort. Commun 10, Rare 45, Épique 250, Mythique 1 000. Légendaire via ticket d'or. Jamais de Cantox.",
};

export default function BoutiquePage() {
  return <BoutiqueCouronnes />;
}
