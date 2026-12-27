import type { Metadata } from "next";
import { fontVariables } from "@/lib/fonts";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ScrollStability } from "@/components/layout/scroll-stability";
import { CookieNotice } from "@/components/legal/cookie-notice";
import { RevealObserver } from "@/components/ui/reveal-observer";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { PressMotion } from "@/components/motion/press-motion";
import { TitleMotion } from "@/components/motion/title-motion";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://cantale.world"),
  title: {
    default: "CANTALE — L'effort crée les forts",
    template: "%s — CANTALE",
  },
  description:
    "CANTALE est un serveur Minecraft survie et royaumes, chill-compétitif : build, PvP et farm. Quatre mondes, quatre classements de royaume, Java et Bedrock.",
  keywords: [
    "CANTALE",
    "serveur Minecraft",
    "serveur Minecraft français",
    "Minecraft royaumes",
    "serveur survie",
    "Minecraft Bedrock",
    "claims",
    "Cantox",
    "Couronnes",
    "items forgés",
  ],
  openGraph: {
    siteName: "CANTALE",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${fontVariables} da-oriflamme h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-ash font-sans text-bone">
        <SmoothScroll />
        <ScrollStability />
        <RevealObserver />
        <TitleMotion />
        <PressMotion />
        <SiteHeader />
        <div className="flex flex-1 flex-col">{children}</div>
        <SiteFooter />
        <CookieNotice />
      </body>
    </html>
  );
}
