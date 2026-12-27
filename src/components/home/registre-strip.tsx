"use client";

import SplitFlapText from "@/components/kokonutui/split-flap-text";

export function RegistreStrip() {
  return (
    <div className="flex justify-center overflow-hidden border-y border-iron-line/60 bg-ash-deep px-4 py-5">
      <SplitFlapText
        words={["PLAY.CANTALE.WORLD", "SAISON 1", "ROYAUMES", "BUILD PVP FARM", "WARZONE", "COURONNES"]}
        className="text-bone"
        tileClassName="bg-ash text-bone"
      />
    </div>
  );
}
