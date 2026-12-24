// The cookie policy: the compliance plan's document — two sections, no page
// index, the updated date from its schema.
import { LegalDoc } from "../site/LegalDoc";
import { uiStringsFor } from "../../lib/ui-strings";
import contentRaw from "../../content/cookies.json";

export default function CookiesPage() {
  return (
    <LegalDoc
      path="/cookies/"
      content={contentRaw as unknown as Parameters<typeof LegalDoc>[0]["content"]}
      updatedLabel={uiStringsFor().updated}
    />
  );
}
