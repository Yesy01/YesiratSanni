"use client";

import { usePathname } from "next/navigation";
import { socialChannels } from "@/data/social";

export function SiteFooter() {
  const pathname = usePathname();

  if (pathname === "/") {
    return null;
  }

  const footerChannels = ["LinkedIn", "Email", "GitHub"]
    .map((label) => socialChannels.find((channel) => channel.label === label))
    .filter((channel): channel is (typeof socialChannels)[number] => Boolean(channel));

  return (
    <footer className="site-footer">
      <div className="shell site-footer__inner">
        <div className="site-footer__links">
          {footerChannels.map((channel) => (
            <a
              key={channel.label}
              href={channel.href}
              target={channel.href.startsWith("http") ? "_blank" : undefined}
              rel={channel.href.startsWith("http") ? "noreferrer" : undefined}
            >
              {channel.label}
            </a>
          ))}
        </div>
        <p className="site-footer__updated mono-label">Last updated March 2026</p>
      </div>
    </footer>
  );
}
