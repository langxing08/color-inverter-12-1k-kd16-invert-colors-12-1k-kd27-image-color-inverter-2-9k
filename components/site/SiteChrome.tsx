// The site's shared chrome: the header (skip link, brand from config.nav,
// the look-alike links with aria-current, the drawer at narrow widths) and
// the footer (every page, in the groups the config names, plus the small
// print). The kit paints the bar's geometry; the look is the site's own.
import { Footer, Header } from "../Layout";
import { uiStringsFor } from "../../lib/ui-strings";

type ConfigLink = { label: string; href: string };
type SiteConfigLite = {
  brandName: string;
  brandLogo: string;
  nav: ConfigLink[];
  footerGroups: { title: string; links: ConfigLink[] }[];
  footerNote: string;
};

import configRaw from "../../lib/site-config.json";
const config = configRaw as unknown as SiteConfigLite;

/** The header: brand link (config.nav's home entry, aria-current when home), then the other pages. */
export function SiteHeader({ path = "/" }: { path?: string }) {
  const t = uiStringsFor();
  const home = config.nav.find((link) => link.href === "/");
  const rest = config.nav.filter((link) => link.href !== "/" && link.href !== "/cookies/");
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
            aria-current={path === (home?.href ?? "/") ? "page" : undefined}
          >
            <span className="ss-brand-mark" aria-hidden="true">
              <img src={config.brandLogo} alt="" width={32} height={32} />
            </span>
            <span className="ss-brand-name">{home?.label ?? config.brandName}</span>
          </a>
        }
        links={
          <>
            {rest.map((link) => (
              <a key={link.href} href={link.href} aria-current={path === link.href ? "page" : undefined}>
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
export function SiteFooter() {
  return (
    <Footer smallprint={config.footerNote}>
      {config.footerGroups.map((group) => (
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
