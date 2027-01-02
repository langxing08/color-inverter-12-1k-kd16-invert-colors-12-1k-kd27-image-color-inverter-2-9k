// The PNG variant of the inverter: the same tool as the home page, preset for
// PNG files, first — then the sections in the content's own order, the
// questions, and the page ending back at the tool. Copy renders as the
// content file wrote it; only links to routes that exist become anchors.
import type { ReactNode } from "react";

import { Closing, Faq, HeroTool, Points, Section } from "../Layout";
import { SiteFooter, SiteHeader } from "../site/SiteChrome";
import { siteConfig } from "../../lib/site-config";
import { InverterTool } from "./InverterTool";
import { SamplePair } from "./SampleScene";
import { uiStringsFor } from "../../lib/ui-strings";
import contentRaw from "../../content/invert-png-colors.json";

type ContentItem = { title?: string; body?: string };
type VariantSection = {
  id: string;
  title: string;
  body?: string;
  items?: ContentItem[];
};
type VariantContent = {
  h1: string;
  heroText?: string;
  sections: VariantSection[];
  faq: { question: string; answer: string }[];
  ctas: { label: string; href: string }[];
};

const content = contentRaw as unknown as VariantContent;

/** Routes this site serves; anything else a body names stays plain text. */
const SITE_LINK_PATTERN = /(\/privacy\/|\/photo-negative-converter\/|\/invert-colors\/|homepage tool|PNG specification)/g;
/** Markdown links the copy wrote itself: [label](href). */
const MARKDOWN_LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Link the site's own bare paths; leave everything else as written. */
function linkPlain(text: string, nextKey: () => number): ReactNode[] {
  const parts: ReactNode[] = [];
  let last = 0;
  let matched = false;
  for (const match of text.matchAll(SITE_LINK_PATTERN)) {
    matched = true;
    const at = match.index ?? 0;
    if (at > last) parts.push(text.slice(last, at));
    const href =
      match[0] === "homepage tool"
        ? "/"
        : match[0] === "PNG specification"
          ? "https://www.w3.org/TR/PNG/"
          : match[0];
    parts.push(
      <a
        key={nextKey()}
        href={href}
        {...(href.startsWith("https://") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {match[0]}
      </a>,
    );
    last = at + match[0].length;
  }
  if (!matched) return [text];
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

/** The copy's words as they are, with its markdown links and the site's own paths as anchors. */
function withSiteLinks(text: string): ReactNode {
  const parts: ReactNode[] = [];
  let key = 0;
  const nextKey = () => key++;
  let last = 0;
  let matched = false;
  for (const match of text.matchAll(MARKDOWN_LINK)) {
    matched = true;
    const at = match.index ?? 0;
    if (at > last) parts.push(...linkPlain(text.slice(last, at), nextKey));
    const href = match[2];
    parts.push(
      <a
        key={nextKey()}
        href={href}
        {...(href.startsWith("https://") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {match[1]}
      </a>,
    );
    last = at + match[0].length;
  }
  if (!matched) return linkPlain(text, nextKey);
  if (last < text.length) parts.push(...linkPlain(text.slice(last), nextKey));
  return parts;
}

export default function InvertPngColorsPage() {
  const t = uiStringsFor();
  const closing = content.sections.find((section) => section.id === "back-to-tool");
  const bodySections = content.sections.filter((section) => section.id !== "back-to-tool");
  const closingLabel = closing?.items?.[0]?.title ?? t.invert;
  const closingLine = [closing?.body, closing?.items?.[0]?.body].filter(Boolean).join(" ");
  return (
    <>
      <SiteHeader config={siteConfig} />
      <main id="main">
        <HeroTool
          title={content.h1}
          intro={content.heroText}
          examples={
            <SamplePair
              labels={{ caption: t.sampleCaption, before: t.original, after: t.inverted, use: t.sampleTry }}
            />
          }
        >
          <InverterTool strings={t} />
        </HeroTool>
        {bodySections.map((section) => {
          const jpgExample = section.id === "jpg-example";
          return (
          <Section
            key={section.id}
            id={section.id}
            title={section.title}
            lead={!jpgExample && section.body ? withSiteLinks(section.body) : undefined}
            aside={
              jpgExample ? (
                <SamplePair
                  sampleKind="photo-jpg"
                  labels={{ caption: t.sampleCaptionJpg, before: t.original, after: t.inverted, use: t.sampleTry }}
                />
              ) : undefined
            }
          >
            {jpgExample && section.body ? (
              <p className="ss-lead lead">{withSiteLinks(section.body)}</p>
            ) : null}
            {section.items?.length ? (
              <Points items={section.items.map((item) => ({ title: item.title, text: item.body }))} />
            ) : null}
          </Section>
          );
        })}
        {content.faq.length ? (
          <Section id="faq" title={t.faqTitle}>
            <Faq
              items={content.faq.map((entry) => ({
                question: entry.question,
                answer: withSiteLinks(entry.answer),
              }))}
            />
          </Section>
        ) : null}
        <Closing
          id={closing?.id ?? "back-to-tool"}
          title={closing?.title ?? "Invert Your PNG Now"}
          line={closingLine}
          action={
            <a className="ss-primary" href="#tool">
              {closingLabel}
            </a>
          }
        />
      </main>
      <SiteFooter config={siteConfig} />
    </>
  );
}
