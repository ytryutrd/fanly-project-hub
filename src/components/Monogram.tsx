import type { CSSProperties } from "react";
import type { Artist } from "@/lib/artists";
import { artistName, useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function Monogram({ artist, className }: { artist: Artist; className?: string }) {
  const { lang } = useT();
  return (
    <span
      aria-hidden="true"
      style={{ "--h": artist.hue } as CSSProperties}
      className={cn(
        "monogram inline-flex shrink-0 items-center justify-center rounded-full font-display leading-none",
        className,
      )}
    >
      <span>{artistName(artist, lang).charAt(0)}</span>
    </span>
  );
}
