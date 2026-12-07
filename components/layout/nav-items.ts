export const navItems = [
  { key: "platform", href: "/products/education-platform" },
  { key: "dogtor", href: "/products/dogtor" },
  { key: "services", href: "/services" },
  { key: "work", href: "/work" },
  { key: "insights", href: "/insights" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
] as const;

export function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/services") return pathname.startsWith("/services") || pathname.startsWith("/solutions");
  return pathname === href || pathname.startsWith(`${href}/`);
}
