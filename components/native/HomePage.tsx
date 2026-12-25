// The home page: a two-column hero — the words and the two ways to start on
// the left, the same scene original and inverted on the right — then the tool,
// the page's own sections in the content's order, the questions late, and the
// page ending back at the tool.
import type { ReactNode } from "react";
import { Closing, Faq, inline, Points, Section } from "../Layout";
import { SiteFooter, SiteHeader } from "../site/SiteChrome";
import { siteConfig } from "../../lib/site-config";
import { InverterTool } from "./InverterTool";
import {
  ExampleCards,
  SampleSceneSvg,
  SwatchPairs,
} from "./SampleScene";
import { HeroActions } from "./HeroActions";
import { heroThumbKinds } from "./HeroThumbs";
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
  heroSub?: string;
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
  const thumbs = heroThumbKinds.map((entry, index) => ({
    ...entry,
    label: [t.eyebrowPhoto, t.eyebrowLineArt, t.eyebrowMono][index] ?? entry.kind,
  }));
  return (
    <>
      <SiteHeader config={siteConfig} />
      <main id="main">
        <section className="ss-section ss-lines ci-hero" aria-labelledby="home-title">
          <div className="ss-container">
            <div className="ci-hero-grid">
              <div className="ci-hero-copy">
                {content.tagline ? <p className="ci-eyebrow">{content.tagline}</p> : null}
                <h1 id="home-title" className="text-display">
                  {content.h1}
                </h1>
                {content.heroSub ? <p className="ci-hero-sub">{content.heroSub}</p> : null}
                <HeroActions choose={t.choose} orTry={t.orTry} kinds={thumbs} />
              </div>
              <figure className="ci-duo" aria-label={t.heroPairAria}>
                <div className="ci-card ci-card-orig">
                  <SampleSceneSvg label={t.original} />
                </div>
                <div className="ci-card ci-card-inv">
                  <SampleSceneSvg inverted label={t.inverted} />
                </div>
                <figcaption className="ci-duo-note">{t.heroPairAria}</figcaption>
              </figure>
            </div>
            <p className="ci-assurance">{t.assurance}</p>
            {content.heroText ? (
              <div className="ci-hero-intro">
                <p>{inline(content.heroText)}</p>
              </div>
            ) : null}
            <InverterTool strings={t} />
          </div>
        </section>
        <Section id="examples" title={t.examplesCaption}>
          <ExampleCards
            labels={{
              photoEyebrow: t.eyebrowPhoto,
              photoTitle: t.examplePhotoTitle,
              photoBody: t.examplePhoto,
              photoSpec: t.examplePhotoSpec,
              lineEyebrow: t.eyebrowLineArt,
              lineTitle: t.exampleLineArtTitle,
              lineBody: t.exampleLineArt,
              lineSpec: t.exampleLineArtSpec,
              monoEyebrow: t.eyebrowMono,
              monoTitle: t.exampleMonoTitle,
              monoBody: t.exampleMono,
              monoSpec: t.exampleMonoSpec,
              before: t.original,
              after: t.inverted,
              try: t.sampleTry,
            }}
          />
        </Section>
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
