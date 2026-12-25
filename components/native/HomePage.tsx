// The home page: the tool first — one compact line (the H1), the inverter,
// the sample pair under it — then the sections in the content's own order,
// the questions late, and the page ending back at the tool.
import { Closing, Faq, HeroTool, inline, Points, Section } from "../Layout";
import { SiteFooter, SiteHeader } from "../site/SiteChrome";
import { siteConfig } from "../../lib/site-config";
import { InverterTool } from "./InverterTool";
import { SampleGallery, SwatchPairs } from "./SampleScene";
import { uiStringsFor } from "../../lib/ui-strings";
import contentRaw from "../../content/home.json";

type ContentItem = { title?: string; body?: string };
type HomeSection = {
  id: string;
  title: string;
  body?: string;
  items?: ContentItem[];
  steps?: ContentItem[];
};
type HomeContent = {
  h1: string;
  tagline?: string;
  heroText?: string;
  sections: HomeSection[];
  faq: { question: string; answer: string }[];
  ctas: { label: string; href: string }[];
  lastUpdated?: string;
};

const content = contentRaw as unknown as HomeContent;

export default function HomePage() {
  const t = uiStringsFor();
  const closing = content.sections[content.sections.length - 1];
  const bodySections = content.sections.slice(0, -1);
  const closingLabel = content.ctas[0]?.label ?? t.invert;
  return (
    <>
      <SiteHeader config={siteConfig} />
      <main id="main">
        <HeroTool
          title={content.h1}
          intro={content.heroText}
          examples={
            <SampleGallery
              labels={{
                caption: t.examplesCaption,
                before: t.original,
                after: t.inverted,
                photo: t.examplePhoto,
                lineArt: t.exampleLineArt,
                mono: t.exampleMono,
                use: t.sampleTry,
              }}
            />
          }
        >
          {content.tagline ? <p className="ci-tagline">{content.tagline}</p> : null}
          <InverterTool strings={t} />
        </HeroTool>
        {content.lastUpdated ? (
          <p className="ci-updated">
            {t.updated}: <time dateTime={content.lastUpdated}>{content.lastUpdated}</time>
          </p>
        ) : null}
        {bodySections.map((section) => {
          const steps = section.steps ?? [];
          if (steps.length) {
            return (
              <Section
                key={section.id}
                id={section.id}
                title={section.title}
                aside={
                  <figure className="ci-pairs">
                    <SwatchPairs label={t.pairsCaption} />
                    <figcaption>{t.pairsCaption}</figcaption>
                  </figure>
                }
              >
                <ol className="ci-steps">
                  {steps.map((step, index) => (
                    <li key={index}>
                      <div>
                        <strong>{step.title}</strong>
                        <span>{inline(step.body)}</span>
                      </div>
                    </li>
                  ))}
                </ol>
                <figure className="ci-media">
                  <img
                    src="/images/invert-pairs.png"
                    alt="Decorative swatch pairs, each color shown beside its inverted counterpart"
                    width={900}
                    height={450}
                    loading="lazy"
                  />
                  <figcaption>
                    Original decorative artwork created for this site, dedicated to the public domain (CC0).
                  </figcaption>
                </figure>
              </Section>
            );
          }
          return (
            <Section
              key={section.id}
              id={section.id}
              title={section.title}
              lead={section.body}
              aside={
                section.id === "why-here" ? (
                  <figure className="ci-pairs">
                    <SwatchPairs label={t.pairsCaption} />
                    <figcaption>{t.pairsCaption}</figcaption>
                  </figure>
                ) : undefined
              }
            >
              {section.items?.length ? (
                <Points items={section.items.map((item) => ({ title: item.title, text: item.body }))} />
              ) : null}
            </Section>
          );
        })}
        {content.faq.length ? (
          <Section id="faq" title={t.faqTitle}>
            <Faq items={content.faq.map((entry) => ({ question: entry.question, answer: entry.answer }))} />
          </Section>
        ) : null}
        <Closing
          id={closing.id}
          title={closing.title}
          line={closing.body}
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
