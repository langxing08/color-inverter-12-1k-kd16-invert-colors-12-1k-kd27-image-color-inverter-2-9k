// The site's shared chrome: the header (skip link, brand, the nav with
// aria-current, the drawer at narrow widths) and the footer (every page, in
// the groups the config names, plus the small print). The kit paints the
// bar's geometry; the look is the site's own. A client component — usePathname
// drives aria-current, so the config arrives as a prop from each page (a
// client component never imports lib/site-config).
"use client";

import { usePathname } from "next/navigation";
import { Footer, Header } from "../Layout";
import { uiStringsFor } from "../../lib/ui-strings";
import type { SiteConfig } from "../../lib/site-config";

/** "/contact" and "/contact/" are the same page; compare normalized, so
 * aria-current never depends on the caller's spelling of the path. */
const norm = (path: string) => path.replace(/\/+$/, "") || "/";

/** The header: brand link (config.nav's home entry), then the other pages;
 * aria-current comes from the router, not from each page passing its path. */
export function SiteHeader({ config, currentPath }: { config: SiteConfig; currentPath?: string }) {
  const pathname = usePathname();
  const t = uiStringsFor();
  const path = norm(currentPath ?? pathname ?? "/");
  const home = config.nav.find((link) => norm(link.href) === "/");
  const rest = config.nav.filter((link) => norm(link.href) !== "/" && norm(link.href) !== "/cookies");
  return (
    <>
      <a className="ss-skip" href="#main">
        {t.skip}
      </a>
      <Header
        brand={
          <a
            className="ss-brand"
            href={home?.href ?? "/"}
            aria-current={path === "/" ? "page" : undefined}
          >
            <span className="ss-brand-mark" aria-hidden="true">
              {config.brandLogo ? (
                <img src={config.brandLogo} alt="" width={32} height={32} />
              ) : (
                <span className="ss-brand-fallback" />
              )}
            </span>
            <span className="ss-brand-name">{home?.label ?? config.brandName}</span>
          </a>
        }
        links={
          <>
            {rest.map((link) => (
              <a key={link.href} href={link.href} aria-current={path === norm(link.href) ? "page" : undefined}>
                {link.label}
              </a>
            ))}
          </>
        }
        menuLabel={t.menu}
      />
    </>
  );
}

/** The footer: one column per config group, then the small print. */
export function SiteFooter({ config }: { config: SiteConfig }) {
  return (
    <Footer smallprint={config.footerNote}>
      {(config.footerGroups ?? []).map((group) => (
        <div key={group.title} className="ci-footer-col">
          <h2>{group.title}</h2>
          <ul>
            {group.links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </Footer>
  );
}
