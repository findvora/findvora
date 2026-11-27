"use client";
import { usePathname } from "next/navigation";
import {
  Home,
  Archive,
  CookingPot,
  BookOpen,
  Ruler,
  Package,
  Scale,
} from "lucide-react";

const links = [
  ["/", "Home", Home],
  ["/categories/home-organization/", "Home Organization", Archive],
  ["/categories/kitchen-solutions/", "Kitchen Solutions", CookingPot],
  ["/guides/", "Buying Guides", BookOpen],
  ["/tools/", "Tools", Ruler],
  ["/products/", "Products", Package],
  ["/compare/", "Compare", Scale],
] as const;
export function MainNav() {
  const pathname = usePathname()?.replace(/\/$/, "") || "/";
  return (
    <nav className="shell main-nav" aria-label="Main navigation">
      {links.map(([href, label, Icon]) => {
        const path = href === "/" ? href : href.slice(0, -1);
        const current = pathname === path;
        const active =
          current || (path !== "/" && pathname.startsWith(path + "/"));
        return (
          <a
            key={href}
            href={href}
            aria-current={current ? "page" : active ? "location" : undefined}
          >
            <Icon aria-hidden="true" size={16} />
            {label}
          </a>
        );
      })}
    </nav>
  );
}
