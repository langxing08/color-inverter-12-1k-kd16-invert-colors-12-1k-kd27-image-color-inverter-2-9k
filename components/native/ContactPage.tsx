// The contact page: what to write and the form where the eye lands, what to
// expect and the limits beside it — the page's three sections in the
// content's own order, split around the one way to reach the operator.
import { inline, Points } from "../Layout";
import { SiteFooter, SiteHeader } from "../site/SiteChrome";
import { siteConfig } from "../../lib/site-config";
import { ContactForm } from "./ContactForm";
import { uiStringsFor } from "../../lib/ui-strings";
import contentRaw from "../../content/contact.json";

type ContactSection = { id: string; title: string; body?: string; items?: { title?: string; body?: string }[] };
type ContactContent = { h1: string; heroText?: string; lastUpdated?: string; sections: ContactSection[] };

const content = contentRaw as unknown as ContactContent;

function Prose({ body }: { body?: string }) {
  if (!body) return null;
  return (
    <>
      {body
        .split(/\n{2,}/)
        .map((part) => part.trim())
        .filter(Boolean)
        .map((part, index) => (
          <p key={index}>{inline(part)}</p>
        ))}
    </>
  );
}

export default function ContactPage() {
  const t = uiStringsFor();
  return (
    <>
      <SiteHeader config={siteConfig} />
      <main id="main">
        <div className="ss-container">
          <h1 className="ci-page-title">{content.h1}</h1>
          {content.heroText ? <p className="ci-legal-lede">{inline(content.heroText)}</p> : null}
          <div className="ci-contact-grid">
            <div className="ci-contact-col">
              {content.sections.map((section) => (
                <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`}>
                  <h2 id={`${section.id}-title`}>{section.title}</h2>
                  <Prose body={section.body} />
                  {section.items?.length ? <Points items={section.items.map((item) => ({ title: item.title, text: item.body }))} /> : null}
                </section>
              ))}
            </div>
            <div className="ci-contact-col">
              <ContactForm strings={t} />
            </div>
          </div>
          {content.lastUpdated ? (
            <p className="ci-updated">
              {t.updated}: <time dateTime={content.lastUpdated}>{content.lastUpdated}</time>
            </p>
          ) : null}
        </div>
      </main>
      <SiteFooter config={siteConfig} />
    </>
  );
}
