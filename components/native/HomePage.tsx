// The home page: a two-column hero — the words on the left, the tool itself on
// the right, so it sits in the first screen — then the before/after pair below
// the grid, the page's own sections in the content's order, the questions
// late, and the page ending back at the tool.
import type { ReactNode } from "react";
import { Closing, Faq, inline, Points, Section } from "../Layout";
import { SiteFooter, SiteHeader } from "../site/SiteChrome";
import { siteConfig } from "../../lib/site-config";
import { InverterTool } from "./InverterTool";
import { ExampleCards } from "./SampleScene";
import { imageDerivatives } from "../../lib/images";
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
  table?: { head: string[]; rows: string[][] };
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

// Bare site paths named in the page's prose are turned into anchors by the
// withSiteLinks renderer; this page links /invert-colors/ as "invert colors"
// alongside the other focused pages its body copy names.
export const SITE_LINK_PATTERN = [
  "/invert-png-colors/",
  "/invert-jpg-colors/",
  "/invert-colors/",
  "/photo-negative-converter/",
];

const content = contentRaw as unknown as HomeContent;

export default function HomePage() {
  const t = uiStringsFor();
  const pairs = imageDerivatives("/images/invert-pairs.png");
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
            <div className="ci-hero-row">
              <h1 id="home-title" className="text-display">
                {content.h1}
              </h1>
              {content.tagline ? <p className="ci-hero-tagline">{content.tagline}</p> : null}
              {content.heroSub ? <p className="ci-hero-sub">{content.heroSub}</p> : null}
            </div>
            <div className="ci-hero-tool">
              <InverterTool strings={t} />
              <HeroActions orTry={t.orTry} kinds={thumbs} />
            </div>
            <figure className="ci-duo" aria-label={t.heroPairAria}>
              <div className="ci-card ci-card-orig">
                <img
                  src="/samples/photo.webp"
                  alt={t.original}
                  width={1200}
                  height={800}
                  loading="lazy"
                />
              </div>
              <div className="ci-card ci-card-inv">
                <img
                  src="/samples/photo-inverted.webp"
                  alt={t.inverted}
                  width={1200}
                  height={800}
                  loading="lazy"
                />
              </div>
              <figcaption className="ci-duo-note">{t.heroPairAria}</figcaption>
            </figure>
            <p className="ci-assurance">{t.assurance}</p>
            {content.heroText ? (
              <div className="ci-hero-intro">
                <p>{inline(content.heroText)}</p>
              </div>
            ) : null}
          </div>
        </section>
        <Section id="examples" title={t.examplesCaption}>
          <ExampleCards
            labels={{
              cards: [
                {
                  kind: "photo",
                  eyebrow: t.eyebrowPhoto,
                  title: t.examplePhotoTitle,
                  body: t.examplePhoto,
                  spec: t.examplePhotoSpec,
                },
                {
                  kind: "portrait",
                  eyebrow: t.eyebrowPortrait,
                  title: t.examplePortraitTitle,
                  body: t.examplePortrait,
                  spec: t.examplePortraitSpec,
                },
                {
                  kind: "still",
                  eyebrow: t.eyebrowStill,
                  title: t.exampleStillTitle,
                  body: t.exampleStill,
                  spec: t.exampleStillSpec,
                },
                {
                  kind: "line",
                  eyebrow: t.eyebrowLineArt,
                  title: t.exampleLineArtTitle,
                  body: t.exampleLineArt,
                  spec: t.exampleLineArtSpec,
                },
                {
                  kind: "mono",
                  eyebrow: t.eyebrowMono,
                  title: t.exampleMonoTitle,
                  body: t.exampleMono,
                  spec: t.exampleMonoSpec,
                },
                {
                  kind: "night",
                  eyebrow: t.eyebrowNight,
                  title: t.exampleNightTitle,
                  body: t.exampleNight,
                  spec: t.exampleNightSpec,
                },
              ],
              before: t.original,
              after: t.inverted,
              try: t.sampleTry,
              credit: (
                <>
                  {t.samplesCredit}{" "}
                  <span className="ci-credit-sources">
                    <a href="https://commons.wikimedia.org/wiki/File:Matterhorn_sunset_2016_(Unsplash).jpg">Sam Ferrara</a>
                    {" · "}
                    <a href="https://commons.wikimedia.org/wiki/File:Woman_with_braids_in_front_of_graffiti_(Unsplash_YG9Z-rN6Q5M).jpg">giano currie</a>
                    {" · "}
                    <a href="https://commons.wikimedia.org/wiki/File:Decorative_Vegetables_(Unsplash).jpg">Pavan Trikutam</a>
                    {" · "}
                    <a href="https://commons.wikimedia.org/wiki/File:Petunia_and_the_city_night_lights_(Unsplash).jpg">Matthew Henry</a>
                    {" · "}
                    <a href="https://commons.wikimedia.org/wiki/File:CLEAR_SKY_2018_(4805785).jpg">U.S. Air National Guard</a>
                    {" · "}
                    <a href="https://clevelandart.org/art/1957.498">The Cleveland Museum of Art</a>
                    {" — CC0 / public domain"}
                  </span>
                </>
              ),
            }}
          />
          {content.lastUpdated ? (
            <p className="ci-updated">
              {t.updated}: <time dateTime={content.lastUpdated}>{content.lastUpdated}</time>
            </p>
          ) : null}
        </Section>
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
                    <picture>
                      {pairs?.sources.map((source) => (
                        <source key={source.type} type={source.type} srcSet={source.srcSet} />
                      ))}
                      <img
                        src="/images/invert-pairs.png"
                        alt={t.pairsCaption}
                        width={pairs?.width ?? 900}
                        height={pairs?.height ?? 450}
                        loading="lazy"
                      />
                    </picture>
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
              </Section>
            );
          }
          return (
            <Section key={section.id} id={section.id} title={section.title} lead={section.body}>
              {section.table?.head?.length ? (
                (() => {
                  const table = section.table;
                  return (
                    <table style={{ tableLayout: 'fixed', minInlineSize: '32rem' }}>
                      <colgroup>
                        {table.head.map((cell, colIndex) => (
                          <col key={`col-${colIndex}`} style={{ width: `${100 / table.head.length}%` }} />
                        ))}
                      </colgroup>
                      <thead>
                        <tr>
                          {table.head.map((cell) => (
                            <th key={cell} scope="col">{inline(cell)}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                    {table.rows.map((row) => (
                      <tr key={row[0]}>
                        {row.map((cell, index) => (
                          <td key={index}>{inline(cell)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                    </table>
                  );
                })()
              ) : null}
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
