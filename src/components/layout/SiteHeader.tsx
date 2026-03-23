"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navItems } from "@/data/nav";

const focusableSelector =
  "a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex='-1'])";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      return;
    }

    const panel = menuRef.current;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    const focusable = Array.from(panel?.querySelectorAll<HTMLElement>(focusableSelector) ?? []);
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    first?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }

      if (event.key !== "Tab" || focusable.length < 2) {
        return;
      }

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      triggerRef.current?.focus();
    };
  }, [menuOpen]);

  function isCurrentPath(href: string) {
    if (href === "/") {
      return pathname === "/";
    }
    if (href === "/projects") {
      return pathname.startsWith("/projects");
    }
    return pathname.startsWith(href);
  }

  return (
    <>
      <header className="site-header">
        <div className="shell site-header__inner site-header__inner--home">
          <button
            ref={triggerRef}
            type="button"
            className={`menu-toggle${menuOpen ? " is-open" : ""}`}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className={`menu-dialog${menuOpen ? " is-open" : ""}`} aria-hidden={!menuOpen}>
        <div
          className="menu-dialog__backdrop"
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
        />
        <div
          id="site-menu"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="menu-title"
          className="menu-dialog__panel"
        >
          <p className="menu-dialog__label sr-only" id="menu-title">
            Menu
          </p>

          <nav className="menu-dialog__nav" aria-label="Primary">
            <ul className="menu-nav">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`menu-nav__link${isCurrentPath(item.href) ? " is-current" : ""}`}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span className="menu-nav__text">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
}
