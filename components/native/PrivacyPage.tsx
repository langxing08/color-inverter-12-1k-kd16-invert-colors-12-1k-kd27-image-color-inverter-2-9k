// The privacy policy: the compliance plan's document, on the reading line
// with the page's index beside it. Inline links wrap existing words (the
// contact options, the cookie notice) — the words themselves never change.
import { LegalDoc, type PhraseLink } from "../site/LegalDoc";
import { uiStringsFor } from "../../lib/ui-strings";
import contentRaw from "../../content/privacy.json";

const LINKS: readonly PhraseLink[] = [
  ["contact options available on this site", "/contact/"],
  ["cookies", "/cookies/"],
];

export default function PrivacyPage() {
  return (
    <LegalDoc
      path="/privacy/"
      content={contentRaw as unknown as Parameters<typeof LegalDoc>[0]["content"]}
      links={LINKS}
      updatedLabel={uiStringsFor().updated}
      reading
    />
  );
}
