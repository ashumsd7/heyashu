/**
 * Main site navbar config (heyashu.in — non-Digital Garden pages & Home).
 * Toggle `enabled: false` to hide a link without deleting it.
 */

export const NAV_ITEMS = [
  { href: "/", label: "Home", enabled: true },
  { href: "/blog", label: "Blogs", enabled: true },
  { href: "/tech", label: "Tech", enabled: true },
  {
    href: "/digital-garden",
    label: "Digital Garden",
    badge: "Notes",
    isSpecial: true,
    enabled: true,
  },
  { href: "/travel", label: "Travel", enabled: true },
  { href: "/tech/projects", label: "Projects", enabled: true },
];

export const MORE_NAV_ITEMS = [
  {
    href: "/misc",
    label: "More About Me",
    desc: "Different facets beyond tech & best captured photos",
  },
  {
    href: "/journey",
    label: "Life Archive",
    desc: "A living feed of books, films, travel & moments",
  },
  {
    href: "/product",
    label: "Projects & Products",
    desc: "1:1 sessions and playbooks for early-career engineers",
  },
  {
    href: "/contributing-guide",
    label: "Contribute",
    desc: "Add notes or blogs to the open-source Digital Garden",
  },
  {
    href: "/tech/resume",
    label: "Resume",
    desc: "Experience, tech stack & work history",
  },
];

/** Clock icon → /journey (Archives) — kept for backwards compatibility */
export const NAV_SHOW_JOURNEY_ICON = true;

export function getNavbarItems() {
  return NAV_ITEMS.filter((item) => item.enabled !== false);
}
