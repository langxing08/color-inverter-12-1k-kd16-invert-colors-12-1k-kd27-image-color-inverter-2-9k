// The site's own interface words, by key: the chrome, the tool's states and
// actions, the contact form and the legal chrome. Pages pass them to client
// tools as props (uiStringsFor(language)); no visitor-facing word the site's
// own code writes is a literal inside a component.
export const uiStrings = {
  en: {
    skip: "Skip to content",
    menu: "Menu",
    // The inverter tool
    toolLabel: "Color inverter",
    dropTitle: "Drop, paste, or choose an image",
    dropHint: "PNG, JPG, WebP or GIF, up to 50 MB. Nothing uploads.",
    choose: "Choose image",
    replace: "Replace",
    sample: "Try a sample image",
    notReady: "Add an image first",
    invert: "Invert colors",
    working: "Decoding image…",
    notImage: "That file did not open as an image. Try PNG, JPG, WebP or GIF.",
    tooLarge: "That file is larger than 50 MB. Try a smaller image.",
    device: "This image is too large for this device to process. Try a smaller one.",
    resultEmpty: "The inverted image appears here. Nothing uploads.",
    original: "Original",
    inverted: "Inverted",
    sampleTag: "Sample",
    download: "Download PNG",
    copy: "Copy image",
    copied: "Copied",
    copyFailed: "Copying failed in this browser: use Download PNG instead.",
    again: "Invert another image",
    faqTitle: "Frequently asked questions",
    pairsCaption: "Each color above its exact opposite: 255 minus the value, channel by channel",
    sampleCaption: "Sample: the same little scene, before and after inversion",
    sampleCaptionJpg: "Sample: a JPG photo, before and after the flip",
    sampleTry: "Try this example",
    examplesCaption: "Examples: six kinds of image, before and after inversion",
    examplePhoto: "A photo becomes its full negative: every color flips to its opposite.",
    examplePortrait: "Skin tones and a multicolor backdrop each flip, so a portrait's whole palette inverts at once.",
    exampleStill: "A still life or product shot reads as bold complements after the flip.",
    exampleLineArt: "Black line art flips to white while the transparent background stays transparent.",
    exampleMono: "In a monochrome image, light and dark simply trade places.",
    exampleNight: "A night scene flips into a bright negative: dark skies glow and the lights go dark.",
    orTry: "Or try:",
    assurance: "Free · no account · local image processing",
    samplesCredit: "Sample photos: public-domain / CC0 images, inverted in your browser by the same local pipeline.",
    heroPairAria: "Before and after inversion",
    eyebrowPhoto: "Photo",
    eyebrowPortrait: "Portrait",
    eyebrowStill: "Still life",
    eyebrowLineArt: "Line art",
    eyebrowMono: "Monochrome",
    eyebrowNight: "Night lights",
    examplePhotoTitle: "A sunset scene",
    examplePortraitTitle: "A portrait in warm light",
    exampleStillTitle: "A still life",
    exampleLineArtTitle: "Line art on transparency",
    exampleMonoTitle: "A monochrome gradient",
    exampleNightTitle: "City lights at night",
    examplePhotoSpec: "RGB → 255 − RGB · alpha untouched",
    examplePortraitSpec: "Skin tones flip · backdrop hues invert",
    exampleStillSpec: "Every hue flips to its complement",
    exampleLineArtSpec: "Strokes flip · transparency preserved",
    exampleMonoSpec: "Grays only · light and dark swap",
    exampleNightSpec: "Dark sky glows · lights flip dark",
    // Contact form
    formName: "Name",
    formEmail: "Email",
    formMessage: "Message",
    formNamePlaceholder: "Your name",
    formEmailPlaceholder: "you@example.com",
    formMessagePlaceholder: "What happened, and what you expected instead.",
    formSubmit: "Send message",
    formSending: "Sending…",
    formStored: "Thanks — your message is stored. The operator replies within a reasonable time.",
    formInvalid: "Please fill in a name, a valid email and the message.",
    formRateLimited:
      "Several messages arrived from this connection just now — please try again in ten minutes.",
    formFailed: "The message could not be stored. Please try again in a moment.",
    // Legal pages
    updated: "Last updated",
  },
} as const;

export type UiStrings = (typeof uiStrings)["en"];

export function uiStringsFor(language?: string): UiStrings {
  const table = uiStrings as unknown as Record<string, UiStrings | undefined>;
  return (language && table[language]) || uiStrings.en;
}
