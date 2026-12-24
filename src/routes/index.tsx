import { createFileRoute, Link } from "@tanstack/react-router";
import { LangToggle, Screen, Wordmark, primaryButton } from "@/components/Screen";
import { useFanly } from "@/lib/fanly-store";
import { useT, type Strings } from "@/lib/i18n";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fanly — دردشة المعجبين" },
      { name: "description", content: "اختر فنانتك ودردش مع معجب يحبّها مثلك." },
      { property: "og:title", content: "Fanly — دردشة المعجبين" },
      { property: "og:description", content: "اختر فنانتك ودردش مع معجب يحبّها مثلك." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { chats } = useFanly();
  const { t } = useT();
  const hasChats = chats.some((c) => !c.blocked);

  return (
    <Screen className="px-7 pt-safe pb-safe">
      <header className="flex items-center justify-between">
        <Wordmark />
        <div className="flex items-center gap-5">
          {hasChats ? (
            <Link to="/chats" className="py-2 text-sm text-muted-foreground">
              {t.chats}
            </Link>
          ) : null}
          <LangToggle />
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center text-center">
        <MatchMark t={t} />
        <h1 className="mt-10 max-w-[16rem] font-display text-[1.375rem] font-medium leading-relaxed">
          {t.homeTagline}
        </h1>
      </main>

      <div className="pb-4">
        <Link to="/pick" className={primaryButton}>
          {t.start}
        </Link>
      </div>
    </Screen>
  );
}

/** Two fans, one shared artist: the idea of Fanly as a small diagram. */
function MatchMark({ t }: { t: Strings }) {
  // "You" sits on the side reading starts from.
  const youX = t.dir === "rtl" ? 232 : 68;
  const otherX = t.dir === "rtl" ? 68 : 232;
  return (
    <svg viewBox="0 0 300 172" className="w-full max-w-[17.5rem]" role="img" aria-label={t.matchLabel}>
      <defs>
        <clipPath id="match-overlap">
          <circle cx="190" cy="86" r="80" />
        </clipPath>
      </defs>
      <circle cx="110" cy="86" r="80" className="fill-card" />
      <circle cx="190" cy="86" r="80" className="fill-card" />
      <circle cx="110" cy="86" r="80" clipPath="url(#match-overlap)" className="fill-rose-soft" />
      <circle cx="110" cy="86" r="80" fill="none" strokeWidth="1" className="stroke-foreground/25" />
      <circle cx="190" cy="86" r="80" fill="none" strokeWidth="1" className="stroke-foreground/25" />
      <g textAnchor="middle" className="font-sans" fontSize="13">
        <text x={youX} y="91" className="fill-muted-foreground">
          {t.you}
        </text>
        <text x={otherX} y="91" className="fill-muted-foreground">
          {t.otherFan}
        </text>
        <text x="150" y="91" fontSize="12.5" fontWeight="500" className="fill-foreground">
          {t.sharedArtist}
        </text>
      </g>
    </svg>
  );
}
