import type { FeaturedBadgeItem } from './types';

/**
 * Build a PeerPush product badge embed from your PeerPush slug.
 * Example: `peerpushListing('boregame')` → `/p/boregame` + `/badge.png`.
 */
export function peerpushListing(
  slug: string,
  options: { alt?: string; width?: number; height?: number } = {},
): FeaturedBadgeItem {
  const trimmed = slug.trim().replace(/^\/+|\/+$/g, '');
  return {
    id: 'peerpush',
    href: `https://peerpush.com/p/${trimmed}`,
    src: `https://peerpush.com/p/${trimmed}/badge.png`,
    alt: options.alt ?? 'Featured on PeerPush',
    width: options.width ?? 230,
    height: options.height ?? 54,
  };
}

/**
 * Build a Scout Forge app badge embed from your Scout Forge app slug.
 */
export function scoutforgeListing(
  slug: string,
  options: { alt?: string; width?: number; height?: number } = {},
): FeaturedBadgeItem {
  const trimmed = slug.trim().replace(/^\/+|\/+$/g, '');
  return {
    id: 'scoutforge',
    href: `https://scoutforge.net/apps/${trimmed}?ref=badge`,
    src: `https://scoutforge.net/badge/${trimmed}/image?theme=light&size=default`,
    alt: options.alt ?? 'Featured on Scout Forge',
    width: options.width ?? 240,
    height: options.height ?? 58,
  };
}

/**
 * Build a TryLaunch / Launch listing href override (badge image is generic).
 */
export function trylaunchListing(
  slug: string,
  options: { alt?: string; width?: number; height?: number } = {},
): FeaturedBadgeItem {
  const trimmed = slug.trim().replace(/^\/+|\/+$/g, '');
  return {
    id: 'trylaunch',
    href: `https://trylaunch.ai/launch/${trimmed}`,
    src: 'https://trylaunch.ai/badges/badge-white.png',
    alt: options.alt ?? 'Featured on Launch',
    width: options.width ?? 180,
    height: options.height ?? 53,
  };
}
