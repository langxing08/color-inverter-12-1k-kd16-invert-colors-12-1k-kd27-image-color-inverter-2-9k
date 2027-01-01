import type { ComponentType } from "react";

import type { Route, SiteConfig } from "../../lib/site-config";

import type { PageContent } from "../../lib/content";

import HomePage from "./HomePage";
import InvertPngColorsPage from "./InvertPngColorsPage";
import InvertJpgColorsPage from "./InvertJpgColorsPage";
import InvertColorsPage from "./InvertColorsPage";
import PhotoNegativeConverterPage from "./PhotoNegativeConverterPage";
import ContactPage from "./ContactPage";
import CookiesPage from "./CookiesPage";
import PrivacyPage from "./PrivacyPage";
import TermsPage from "./TermsPage";

// AUTO-COMPOSED by the per-route native authoring pass — entries are
// merged per route from each accepted patch; hand edits are overwritten.
// An unregistered route renders the deterministic composition.

export type NativeRouteProps = {
  route: Route;
  content: PageContent;
  config: SiteConfig;
};

export const nativeRoutes: Record<string, ComponentType<NativeRouteProps>> = {
  "/": HomePage,
  "/invert-png-colors/": InvertPngColorsPage,
  "/invert-jpg-colors/": InvertJpgColorsPage,
  "/invert-colors/": InvertColorsPage,
  "/photo-negative-converter/": PhotoNegativeConverterPage,
  "/contact/": ContactPage,
  "/cookies/": CookiesPage,
  "/privacy/": PrivacyPage,
  "/terms/": TermsPage,
};

