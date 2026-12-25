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
    dropTitle: "Drop an image here, paste it, or choose a file",
    dropHint:
      "PNG, JPG, WebP or GIF, up to 50 MB. Nothing uploads; the image stays on your device.",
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
    sampleTry: "Try this example",
    examplesCaption: "Examples: three kinds of image, before and after inversion",
    examplePhoto: "A photo becomes its full negative: every color flips to its opposite.",
    exampleLineArt: "Black line art flips to white while the transparent background stays transparent.",
    exampleMono: "In a monochrome image, light and dark simply trade places.",
    orTry: "Or try:",
    assurance: "Free · no account · local image processing",
    heroPairAria: "The same little scene before and after color inversion",
    eyebrowPhoto: "Photo",
    eyebrowLineArt: "Line art",
    eyebrowMono: "Monochrome",
    examplePhotoTitle: "A daylight scene",
    exampleLineArtTitle: "Line art on transparency",
    exampleMonoTitle: "A night scene",
    examplePhotoSpec: "RGB → 255 − RGB · alpha untouched",
    exampleLineArtSpec: "Strokes flip · transparency preserved",
    exampleMonoSpec: "Grays only · light and dark swap",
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
