import Link from "next/link";
import { identity } from "@/data/identity";
import { socialChannels } from "@/data/social";

export function SiteFooter({ showAnalyticsDisclosure }: { showAnalyticsDisclosure: boolean }) {
  return (
    <footer className="editorial-footer editorial-chrome">
      <div className="editorial-shell editorial-footer__inner">
        <div className="editorial-footer__identity">
          <Link href="/" prefetch={false} className="editorial-wordmark">
            {identity.compactName}<span aria-hidden="true">.</span>
          </Link>
          <p>but you can call me {identity.nickname}</p>
        </div>
        <nav aria-label="Footer">
          <Link id="life" href="/life/" prefetch={false}>Life</Link>
          {socialChannels.map(({ label, href }) => (
            <a key={label} href={href}>{label}</a>
          ))}
        </nav>
        {showAnalyticsDisclosure && (
          <p className="editorial-footer__privacy">
            This site uses Cloudflare Web Analytics to measure visits and performance without cookies.
          </p>
        )}
      </div>
    </footer>
  );
}
