// The terms of service: the compliance plan's document, on the reading line
// with the page's index beside it.
import { LegalDoc } from "../site/LegalDoc";
import { uiStringsFor } from "../../lib/ui-strings";
import contentRaw from "../../content/terms.json";

export default function TermsPage() {
  return (
    <LegalDoc
      path="/terms/"
      content={contentRaw as unknown as Parameters<typeof LegalDoc>[0]["content"]}
      updatedLabel={uiStringsFor().updated}
      reading
    />
  );
}
