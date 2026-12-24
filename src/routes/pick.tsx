import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Monogram } from "@/components/Monogram";
import { LangToggle, Screen, Wordmark, primaryButton } from "@/components/Screen";
import { ARTISTS } from "@/lib/artists";
import { chooseFavorite, toggleExtraArtist, useFanly } from "@/lib/fanly-store";
import { artistName, useT } from "@/lib/i18n";
import { MAX_EXTRAS } from "@/lib/selection";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/pick")({
  head: () => ({
    meta: [
      { title: "اختر فنانتك — Fanly" },
      { name: "description", content: "اختر فنانتك المفضلة لنوصلك بمعجب يحبّها مثلك." },
      { property: "og:title", content: "اختر فنانتك — Fanly" },
      { property: "og:description", content: "اختر فنانتك المفضلة لنوصلك بمعجب يحبّها مثلك." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Pick,
});

function Pick() {
  const { favorite, extras } = useFanly();
  const { lang, t } = useT();
  const extrasFull = extras.length >= MAX_EXTRAS;

  return (
    <Screen>
      <header className="flex items-center justify-between px-6 pt-safe">
        <Wordmark />
        <LangToggle />
      </header>

      <main className="flex-1 px-6 pb-36 pt-8">
        <h1 className="font-display text-[1.625rem] font-medium leading-snug">{t.pickTitle}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{t.pickHint}</p>

        <div role="radiogroup" aria-label={t.favoriteLabel} className="mt-7 grid grid-cols-3 gap-x-3 gap-y-6">
          {ARTISTS.map((artist) => {
            const selected = favorite === artist.id;
            return (
              <button
                key={artist.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => chooseFavorite(artist.id)}
                className="group flex flex-col items-center gap-2.5 outline-hidden"
              >
                <span
                  className={cn(
                    "relative rounded-full p-1 ring-1 ring-transparent transition group-focus-visible:ring-ring",
                    selected && "ring-primary",
                  )}
                >
                  <Monogram artist={artist} className="size-[4.5rem] text-2xl" />
                  {selected ? (
                    <span className="absolute -bottom-0.5 -end-0.5 flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground ring-2 ring-background">
                      <Check className="size-3.5" strokeWidth={2.5} />
                    </span>
                  ) : null}
                </span>
                <span
                  className={cn(
                    "text-center text-[0.8125rem] leading-tight text-muted-foreground",
                    selected && "font-medium text-foreground",
                  )}
                >
                  {artistName(artist, lang)}
                </span>
              </button>
            );
          })}
        </div>

        {favorite ? (
          <section className="mt-10 border-t pt-7">
            <div className="flex items-baseline justify-between">
              <h2 className="font-display text-lg font-medium">{t.otherArtists}</h2>
              <span className="text-xs text-muted-foreground">
                {t.optionalCount(extras.length, MAX_EXTRAS)}
              </span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {ARTISTS.filter((a) => a.id !== favorite).map((artist) => {
                const on = extras.includes(artist.id);
                return (
                  <button
                    key={artist.id}
                    type="button"
                    aria-pressed={on}
                    disabled={!on && extrasFull}
                    onClick={() => toggleExtraArtist(artist.id)}
                    className={cn(
                      "h-10 rounded-full border bg-card px-4 text-sm text-foreground/80 transition disabled:opacity-35",
                      on && "border-primary bg-primary text-primary-foreground",
                    )}
                  >
                    {artistName(artist, lang)}
                  </button>
                );
              })}
            </div>
          </section>
        ) : null}
      </main>

      <div className="pointer-events-none fixed inset-x-0 bottom-0 bg-linear-to-t from-background from-60% to-transparent">
        <div className="pointer-events-auto mx-auto w-full max-w-[430px] px-6 pt-8 pb-safe">
          {favorite ? (
            <Link to="/waiting" className={primaryButton}>
              {t.findFan}
            </Link>
          ) : (
            <button type="button" disabled className={primaryButton}>
              {t.findFan}
            </button>
          )}
        </div>
      </div>
    </Screen>
  );
}
