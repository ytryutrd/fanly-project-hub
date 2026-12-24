import type { CSSProperties } from "react";
import type { Artist } from "@/lib/artists";
import { artistPhoto } from "@/lib/artist-photos";
import { artistName, useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function Monogram({ artist, className }: { artist: Artist; className?: string }) {
  const { lang } = useT();
  const photo = artistPhoto(artist.id);
  return (
    <span
      aria-hidden="true"
      style={{ "--h": artist.hue } as CSSProperties}
      className={cn(
        "monogram inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-display leading-none",
        className,
      )}
    >
      {photo ? (
        <img src={photo} alt="" width={320} height={320} className="size-full object-cover" />
      ) : (
        <span>{artistName(artist, lang).charAt(0)}</span>
      )}
    </span>
  );
}
