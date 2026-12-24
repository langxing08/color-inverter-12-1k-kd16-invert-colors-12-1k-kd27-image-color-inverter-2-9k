// The legal pages' shared document body: title, lede, last-updated line when
// the schema carries a date, then each section in the content's order on the
// page's reading line. Pages the design drew the same way share this one
// composition; the copy stays exactly the content files' own words, with the
// few inline links the compliance plan asks for added around existing words.
import { inline, Section } from "../Layout";
import { SiteFooter, SiteHeader } from "./SiteChrome";
import { siteConfig } from "../../lib/site-config";
import type { ReactNode } from "react";

export type LegalSection = { id: string; title: string; body: string };
export type LegalContent = {
  h1: string;
  heroText?: string;
  sections: LegalSection[];
  schema?: { dateModified?: string };
};

export type PhraseLink = readonly [phrase: string, href: string];

/** Wraps exact existing phrases in links; the words themselves never change. */
export function linkify(text: string, links?: readonly PhraseLink[]): string {
  if (!links?.length) return text;
  let out = text;
  for (const [phrase, href] of links) {
    if (!out.includes(phrase)) continue;
    const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    out = out.replace(new RegExp(`(?<![\\[(>])${escaped}(?![\\])>(])`), `[${phrase}](${href})`);
  }
  return out;
}

export function LegalDoc({
  path,
  content,
  links,
  updatedLabel,
  reading,
}: {
  path: string;
  content: LegalContent;
  links?: readonly PhraseLink[];
  updatedLabel: string;
  reading?: boolean;
}) {
  const date = content.schema?.dateModified;
  return (
    <>
      <SiteHeader config={siteConfig} currentPath={path} />
      <main id="main" className="ci-legal">
        <div className="ss-container">
          <h1 className="ci-page-title">{content.h1}</h1>
          {content.heroText ? <p className="ci-legal-lede">{inline(content.heroText)}</p> : null}
          {date ? (
            <p className="ci-legal-date">
              {updatedLabel}{" "}
              <time dateTime={date}>
                {new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                  timeZone: "UTC",
                })}
              </time>
            </p>
          ) : null}
        </div>
        {content.sections.map((section) => (
          <Section key={section.id} id={section.id} title={section.title}>
            {section.body
              .split(/\n{2,}/)
              .map((part) => part.trim())
              .filter(Boolean)
              .map((part, index) => (
                <p key={index}>{inline(linkify(part, links))}</p>
              ))}
          </Section>
        ))}
      </main>
      <SiteFooter config={siteConfig} />
    </>
  );
}
