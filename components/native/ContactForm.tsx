"use client";
// The contact form: the site's own fields posting to the site's own Worker,
// which stores the message in D1 and answers; the status line reports what
// happened, next to the form that caused it.
import { useState, type FormEvent } from "react";
import type { UiStrings } from "../../lib/ui-strings";

type Status = "idle" | "sending" | "stored" | "invalid" | "rate" | "error";

export function ContactForm({ strings }: { strings: UiStrings }) {
  const [status, setStatus] = useState<Status>("idle");
  const sending = status === "sending";

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!name || !emailOk || !message) {
      setStatus("invalid");
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch("/api/_site/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (response.ok) {
        setStatus("stored");
        form.reset();
        return;
      }
      setStatus(response.status === 429 ? "rate" : "error");
    } catch {
      setStatus("error");
    }
  };

  const text =
    status === "stored"
      ? strings.formStored
      : status === "invalid"
        ? strings.formInvalid
        : status === "rate"
          ? strings.formRateLimited
          : status === "error"
            ? strings.formFailed
            : "";

  return (
    <form className="ci-form" data-shipsite-contact onSubmit={(event) => void onSubmit(event)} noValidate>
      <label>
        {strings.formName}
        <input name="name" type="text" required maxLength={120} autoComplete="name" placeholder={strings.formNamePlaceholder} />
      </label>
      <label>
        {strings.formEmail}
        <input name="email" type="email" required maxLength={200} autoComplete="email" placeholder={strings.formEmailPlaceholder} />
      </label>
      <label>
        {strings.formMessage}
        <textarea name="message" required maxLength={4000} rows={6} placeholder={strings.formMessagePlaceholder} />
      </label>
      <button className="ss-primary" type="submit" aria-busy={sending || undefined}>
        {sending ? strings.formSending : strings.formSubmit}
      </button>
      <p className="ci-form-status" data-shipsite-status role="status" aria-live="polite">
        {text}
      </p>
    </form>
  );
}
