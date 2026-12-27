"use client";

import AttractButton from "@/components/kokonutui/attract-button";

const DISCORD_URL = "https://discord.gg/65a9upGPHx";

export function JoinDiscordMagnet() {
  return (
    <AttractButton
      className="h-auto min-w-0 rounded-none border border-ember bg-transparent px-5 py-3 font-tech text-[11px] uppercase tracking-[0.22em] text-ember-glow hover:bg-ember hover:text-bone dark:bg-transparent dark:text-ember-glow dark:hover:bg-ember dark:hover:text-bone"
      containerClassName="text-gold"
      onClick={() => {
        window.open(DISCORD_URL, "_blank", "noopener,noreferrer");
      }}
    >
      Rejoindre le Discord
    </AttractButton>
  );
}
