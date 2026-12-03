import type { FeaturedBadgeId } from './catalog';
import { FEATURED_BADGE_IDS } from './catalog';

/**
 * Human-facing notes for every selectable catalog id.
 * Kept in sync with `FEATURED_BADGE_CATALOG` via unit tests.
 * Regenerated from LaunchHub `badgeRequired` rows (+ `badgeNote` when present).
 *
 * Distinctions used below:
 * - **Required on your site** — what the free/conditional path asks you to place.
 * - **Directory listing rel** — what the directory promises on *their* outbound links
 *   (separate from the backlink/badge they ask you to add).
 * - Rendering a badge does **not** mean your product is approved or listed.
 */
export type FeaturedBadgeRequirement =
  | 'required-for-free'
  | 'conditional'
  | 'optional-reciprocal'
  | 'unknown';

export type FeaturedBadgeProviderNote = {
  id: FeaturedBadgeId;
  name: string;
  site: string;
  requirement: FeaturedBadgeRequirement;
  /** What free / badge paths expect on *your* site. */
  onSite: string;
  /** Values consumers typically override (product slug, listing URL, theme). */
  supplyYourself?: string;
  variants?: string;
  listingNote?: string;
};

export const FEATURED_BADGE_PROVIDER_NOTES = [
  {
    id: "fazier",
    name: "Fazier",
    site: "https://fazier.com/",
    requirement: "required-for-free",
    onSite:
      "badge_required: yes — Fazier badge / footer backlink on homepage. Free submit also requires your site DR > 0.",
    variants: "`badge_type` / `theme` query params on the SVG endpoint (default catalog uses `launched` + `light`).",
    listingNote:
      "LaunchHub marks `homepageBadgeRequired: true` for the free path.",
  },
  {
    id: "neeed",
    name: "Neeed Directory",
    site: "https://neeed.directory",
    requirement: "required-for-free",
    onSite: "badge_required: yes — Neeed Directory badge / footer link",
    variants: "Official dark asset also exists at `/badges/neeed-badge-dark.svg` (override `src`).",
  },
  {
    id: "twelve",
    name: "Twelve Tools",
    site: "https://twelve.tools",
    requirement: "required-for-free",
    onSite:
      "Free listing with badge can go live the same day. Live Visit outbound observed as rel=noopener (no nofollow/ugc) on 2026-11-15 BoreGame listing.",
    variants: "Dark badge: `https://twelve.tools/badge0-dark.svg`.",
  },
  {
    id: "turbo0",
    name: "Turbo0",
    site: "https://turbo0.com/",
    requirement: "required-for-free",
    onSite: "Free path requires an on-site badge/backlink (LaunchHub `badgeRequired`).",
    variants: "Dark badge: `https://img.turbo0.com/badge-listed-dark.svg`.",
    listingNote:
      "Present in LaunchHub low-score skip list; still badge-required for its free path.",
  },
  {
    id: "ufind",
    name: "Ufind.best",
    site: "https://ufind.best/",
    requirement: "required-for-free",
    onSite:
      "Free launches require a ufind.best badge/backlink for the launch week (badge verified 2026-11-15). Queued listing outbound was rel=nofollow noopener noreferrer. Official terms: stays nofollow unless top 3 for lifetime dofollow; Premium $19 skips badge and guarantees lifetime dofollow. Confirmed 2026-11-15.",
    variants: "Dark badge: `https://ufind.best/badges/ufind-best-badge-dark.svg`.",
  },
  {
    id: "launchbuff",
    name: "LaunchBuff",
    site: "https://launchbuff.com/",
    requirement: "required-for-free",
    onSite: "Free path requires an on-site badge/backlink (LaunchHub `badgeRequired`).",
  },
  {
    id: "launchigniter",
    name: "LaunchIgniter",
    site: "https://launchigniter.com/",
    requirement: "required-for-free",
    onSite: "Free path requires an on-site badge/backlink (LaunchHub `badgeRequired`).",
  },
  {
    id: "lovableapp",
    name: "Lovable APP",
    site: "https://lovableapp.org/",
    requirement: "required-for-free",
    onSite:
      "Free listing requires a homepage Lovable App badge plus Verify Link (DR must be > 2). This is a hard pre-submit gate, not an optional post-submit dofollow badge; listing dofollow is unconfirmed. Login is required after choosing Free. Paid Fast Pass from $29.9 can skip the badge. As of 2026-11-12; sources: bestfor-kids-14d/evidence/lovableapp-2026-11-10-note.txt, uwarp-31-14d/evidence/lovableapp-date-time-stamp-drop.txt.",
    listingNote:
      "LaunchHub marks `homepageBadgeRequired: true` for the free path.",
  },
  {
    id: "startupfame",
    name: "Startup Fame",
    site: "https://startupfa.me/",
    requirement: "required-for-free",
    onSite: "Free path requires a homepage verification badge",
    listingNote:
      "LaunchHub marks `homepageBadgeRequired: true` for the free path.",
  },
  {
    id: "startupfast",
    name: "Startupfa",
    site: "https://startupfa.st/",
    requirement: "required-for-free",
    onSite: "Free path requires an on-site badge/backlink (LaunchHub `badgeRequired`).",
  },
  {
    id: "sumodir",
    name: "SumoDir",
    site: "https://sumodir.com/",
    requirement: "required-for-free",
    onSite:
      "Two different links: (1) Free listing requires you to place a site badge and a dofollow backlink to SumoDir on your homepage or footer, verified before the form. (2) Official Free plan copy promises 1 dofollow listing link from SumoDir to your product — that is the directory outbound listing attribute, not the required on-site backlink. Premium $15 skips the on-site badge. As of 2026-11-10; source: boregame-14d/evidence/sumodir-note.txt.",
  },
  {
    id: "yodirectory",
    name: "yo.directory",
    site: "https://yo.directory/",
    requirement: "required-for-free",
    onSite:
      "Free plan requires a live website backlink to yo.directory (the listing stays live while the link stays live). Dofollow of that backlink and of the listing link is unconfirmed. Basic $19 / Pro $19/mo skip the backlink. As of 2026-11-10; source: hackeryoutube-14d/evidence/yo-directory-note.txt.",
    variants: "Light: `/badges/yo-directory-featured-light.svg` (also aliased at `/badge.svg`). Dark: `/badges/yo-directory-featured-dark.svg`.",
  },
  {
    id: "aijustbetter",
    name: "AI Just Better",
    site: "https://aijustbetter.com/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.aijustbetter.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "basedtools",
    name: "Basedtools",
    site: "https://basedtools.ai/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.basedtools.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "dangai",
    name: "Dang AI",
    site: "https://dang.ai/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.dangai.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "dokeyai",
    name: "DokeyAI",
    site: "https://dokeyai.com/",
    requirement: "required-for-free",
    onSite:
      "Free pack: add the partner footer link, then the site can be approved. Review is described as about 48 hours. No official badge image URL is in the LaunchHub snapshot, so the catalog ships a neutral package fallback image (not an official DokeyAI badge) until you override `src`.",
    supplyYourself:
      "`overrides.dokeyai.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "findalternative",
    name: "FindAlternative",
    site: "https://findalternative.to/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.findalternative.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "firstlook",
    name: "Firstlook",
    site: "https://firstlook.tools/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.firstlook.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "gets",
    name: "Gets",
    site: "https://gets.tools/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.gets.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "mossai",
    name: "MossAI",
    site: "https://mossai.org/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.mossai.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "productfame",
    name: "ProductFame",
    site: "https://productfame.com/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.productfame.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
    listingNote:
      "Present in LaunchHub low-score skip list; still badge-required for its free path.",
  },
  {
    id: "tinyhunt",
    name: "Tinyhunt",
    site: "https://tinyhunt.dev/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.tinyhunt.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "tooldirs",
    name: "Tooldirs",
    site: "https://tooldirs.com/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.tooldirs.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "toolpilot",
    name: "Toolpilot",
    site: "https://toolpilot.ai/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.toolpilot.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "topaihubs",
    name: "Topaihubs",
    site: "https://topaihubs.com/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.topaihubs.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "600tools",
    name: "600.tools",
    site: "https://600.tools/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.600tools.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "aidreamhub",
    name: "AI Dream Hub",
    site: "https://aidreamhub.com/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.aidreamhub.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "aifinderplus",
    name: "AI Finder Plus",
    site: "https://aifinderplus.com/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.aifinderplus.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "aijet",
    name: "AI Jet",
    site: "https://aijet.cc/",
    requirement: "required-for-free",
    onSite: "Free plan: badge verification required before listing.",
    supplyYourself:
      "`overrides.aijet.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "aitooltrek",
    name: "AI Tool Trek",
    site: "https://aitooltrek.com/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.aitooltrek.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "aiboom",
    name: "AIBoom Tools",
    site: "https://aiboom.tools/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.aiboom.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "aihubs",
    name: "AIHubs",
    site: "https://aihubs.ai/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.aihubs.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "allthedles",
    name: "All The DLEs",
    site: "https://allthedles.com/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.allthedles.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
    listingNote:
      "Present in LaunchHub low-score skip list; still badge-required for its free path.",
  },
  {
    id: "awesometools",
    name: "Awesome.tools",
    site: "https://awesome.tools/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.awesometools.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "bestserp",
    name: "Best SERP",
    site: "https://best.serp.co/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.bestserp.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "bestsky",
    name: "BestSky Tools",
    site: "https://bestsky.tools/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.bestsky.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "dayslaunch",
    name: "DaysLaunch",
    site: "https://dayslaunch.com/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.dayslaunch.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "devhub",
    name: "DevHub.best",
    site: "https://devhub.best/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.devhub.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "dofollowtools",
    name: "Dofollow.tools",
    site: "https://dofollow.tools/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.dofollowtools.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "fwfw",
    name: "FWFW",
    site: "https://fwfw.app/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.fwfw.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "hotools",
    name: "HoTools",
    site: "https://hotools.com/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.hotools.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "justdirectory",
    name: "Just Directory",
    site: "https://justdirectory.org/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.justdirectory.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
    listingNote:
      "Present in LaunchHub low-score skip list; still badge-required for its free path.",
  },
  {
    id: "justsimple",
    name: "Just Simple Tools",
    site: "https://justsimple.tools/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.justsimple.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "launchstreak",
    name: "Launch Streak",
    site: "https://launchstreak.dev/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.launchstreak.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "launchator",
    name: "Launchator",
    site: "https://launchator.com/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.launchator.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "launchitfast",
    name: "Launchit.fast",
    site: "https://launchit.fast/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.launchitfast.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "launchtory",
    name: "Launchtory",
    site: "https://launchtory.com/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.launchtory.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "listyourproject",
    name: "List Your Project",
    site: "https://listyourproject.com/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.listyourproject.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "magicbox",
    name: "MagicBox Tools",
    site: "https://magicbox.tools/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.magicbox.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "makeitlast",
    name: "Makeitla.st",
    site: "https://makeitla.st/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.makeitlast.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "mf8",
    name: "MF8",
    site: "https://mf8.biz/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.mf8.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "newtool",
    name: "NewTool.site",
    site: "https://newtool.site/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.newtool.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "popwebtools",
    name: "Pop Web Tools",
    site: "https://popwebtools.com/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.popwebtools.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
    listingNote:
      "Present in LaunchHub low-score skip list; still badge-required for its free path.",
  },
  {
    id: "productwatch",
    name: "ProductWatch",
    site: "https://productwatch.io/",
    requirement: "required-for-free",
    onSite:
      "Continue without a pass -> Launch after 30 days -> Schedule; no payment, no badge. Official '73 DR do-follow' is a platform claim only — live Visit Website had no rel attribute; dofollow not guaranteed. Confirmed 2026-11-14.",
    supplyYourself:
      "`overrides.productwatch.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "saascity",
    name: "SaaS City",
    site: "https://saascity.io/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.saascity.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "saasgrow",
    name: "SaaS Grow",
    site: "https://saasgrow.app/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.saasgrow.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "saastool",
    name: "SaaS Tool",
    site: "https://saastool.site/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.saastool.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "scrolllaunch",
    name: "ScrollLaunch",
    site: "https://scrolllaunch.com/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.scrolllaunch.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "startuptrusted",
    name: "Startup Trusted",
    site: "https://startuptrusted.com/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.startuptrusted.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
    listingNote:
      "Present in LaunchHub low-score skip list; still badge-required for its free path.",
  },
  {
    id: "thefreesite",
    name: "The Free Site",
    site: "https://thefreesite.com/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.thefreesite.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "toolrain",
    name: "ToolRain",
    site: "https://toolrain.com/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.toolrain.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "toolsnetwork",
    name: "Tools Network",
    site: "https://toolsnetwork.co/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.toolsnetwork.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "uiuxdeck",
    name: "UI UX Deck",
    site: "https://uiuxdeck.com/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.uiuxdeck.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
  {
    id: "weekhack",
    name: "WeekHack",
    site: "https://weekhack.com/",
    requirement: "required-for-free",
    onSite:
      "LaunchHub marks `badgeRequired: true`, but this snapshot has no official badge image URL. The catalog ships a neutral package fallback image (not an official provider badge). Override `src` with a verified directory asset when you have one.",
    supplyYourself:
      "`overrides.weekhack.src` with a verified official badge URL, and optionally `href` for a product listing. Until then the generic package badge renders.",
  },
] as const satisfies readonly FeaturedBadgeProviderNote[];

export type FeaturedBadgeProviderNoteId = (typeof FEATURED_BADGE_PROVIDER_NOTES)[number]['id'];

/** Stable map for lookups; keys are exactly `FEATURED_BADGE_IDS`. */
export const FEATURED_BADGE_PROVIDER_NOTES_BY_ID: Readonly<
  Record<FeaturedBadgeId, FeaturedBadgeProviderNote>
> = Object.fromEntries(FEATURED_BADGE_PROVIDER_NOTES.map(note => [note.id, note])) as Record<
  FeaturedBadgeId,
  FeaturedBadgeProviderNote
>;

/** Exhaustive id list derived from notes (must match catalog order independently via tests). */
export const FEATURED_BADGE_PROVIDER_NOTE_IDS: readonly FeaturedBadgeId[] =
  FEATURED_BADGE_PROVIDER_NOTES.map(note => note.id);

/** Runtime guard helper used by tests. */
export function assertProviderNotesCoverCatalog(): void {
  const noteIds = new Set<string>(FEATURED_BADGE_PROVIDER_NOTE_IDS);
  const catalogIds = new Set<string>(FEATURED_BADGE_IDS);
  if (noteIds.size !== catalogIds.size) {
    throw new Error(
      `provider notes size ${noteIds.size} != catalog size ${catalogIds.size}`,
    );
  }
  for (const id of catalogIds) {
    if (!noteIds.has(id)) {
      throw new Error(`missing provider note for catalog id: ${id}`);
    }
  }
}
