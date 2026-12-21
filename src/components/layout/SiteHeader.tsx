"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { identity } from "@/data/identity";
import { navItems } from "@/data/nav";

export function SiteHeader() {
  const pathname = usePathname();
  const current = pathname.endsWith("/") ? pathname : `${pathname}/`;

  return (
    <header className="editorial-header editorial-chrome">
      <div className="editorial-shell editorial-header__inner">
        <Link className="editorial-wordmark" href="/" prefetch={false} aria-current={current === "/" ? "page" : undefined}>
          {identity.compactName}<span aria-hidden="true">.</span>
        </Link>
        <nav aria-label="Primary">
          <ul className="editorial-nav" role="list">
            {navItems.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  prefetch={false}
                  aria-current={current === href || (href === "/blog/" && current.startsWith(href)) ? "page" : undefined}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
