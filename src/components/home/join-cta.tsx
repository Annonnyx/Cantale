import Link from "next/link";
import BackgroundPaths from "@/components/kokonutui/background-paths";
import { CopyIp } from "@/components/layout/copy-ip";
import { JoinDiscordMagnet } from "./join-discord-magnet";

export function JoinCta() {
  return (
    <section
      id="rejoindre"
      aria-labelledby="rejoindre-title"
      className="relative overflow-hidden border-t border-iron-line/60"
    >
      <BackgroundPaths
        count={34}
        spread={0.9}
        angle={-8}
        className="absolute inset-0 min-h-0 bg-transparent text-gold"
      >
        {null}
      </BackgroundPaths>
      <div className="reveal relative mx-auto flex w-full max-w-4xl flex-col items-center gap-8 px-5 py-24 text-center sm:px-8 sm:py-32">
        <span className="font-tech text-[10px] uppercase tracking-[0.3em] text-ember-glow">
          Rejoindre la forge
        </span>
        <h2 id="rejoindre-title" className="font-display text-4xl font-semibold leading-[1.05] text-bone sm:text-6xl">
          Ton royaume t&apos;attend.
        </h2>
        <p className="max-w-xl text-base leading-relaxed text-steel">
          Copie l&apos;adresse, lance Minecraft Java ou Bedrock, et entre dans le registre.
          Le tutoriel, le kit et le hub t&apos;accueillent dès la première connexion.
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <CopyIp />
          <JoinDiscordMagnet />
        </div>
        <p className="font-tech text-[10px] uppercase tracking-[0.24em] text-steel">
          Avant d&apos;entrer,{" "}
          <Link
            href="/reglement"
            className="text-steel-light underline decoration-iron-line underline-offset-4 transition-colors hover:text-bone"
          >
            lis le règlement
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
