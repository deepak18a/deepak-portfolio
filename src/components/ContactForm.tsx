"use client";

import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { useState, type FormEvent } from "react";
import { profile } from "@/data/portfolio";

type FormNotice = {
  kind: "error" | "info";
  text: string;
};

export function ContactForm() {
  const [isPreparing, setIsPreparing] = useState(false);
  const [notice, setNotice] = useState<FormNotice | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    if (!profile.contactEmail) {
      setNotice({
        kind: "error",
        text: "Contact email is not configured. Please try again later.",
      });
      return;
    }

    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const sender = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    setNotice(null);
    setIsPreparing(true);

    try {
      await new Promise((resolve) => window.setTimeout(resolve, 150));
      const email = new URL(`mailto:${profile.contactEmail}`);
      email.searchParams.set("subject", `Portfolio message from ${name}`);
      email.searchParams.set("body", `From: ${name} (${sender})\n\n${message}`);
      window.location.href = email.toString();
      setNotice({
        kind: "info",
        text: "Your email app should open with a draft. Review it and send it there.",
      });
    } catch (error) {
      console.error("Unable to prepare the contact email.", error);
      setNotice({
        kind: "error",
        text: "We couldn't prepare your email. Please use the email link instead.",
      });
    } finally {
      setIsPreparing(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-fields-row">
        <label className="form-field">
          <span>Your name</span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            maxLength={100}
            placeholder="Name"
            required
          />
        </label>
        <label className="form-field">
          <span>Email address</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            maxLength={254}
            placeholder="you@example.com"
            required
          />
        </label>
      </div>

      <label className="form-field">
        <span>Message</span>
        <textarea
          name="message"
          rows={5}
          minLength={10}
          maxLength={4000}
          placeholder="How can I help?"
          required
        />
      </label>

      <div className="contact-form-bottom">
        <button className="button-primary" type="submit" disabled={isPreparing}>
          {isPreparing ? (
            <>
              Preparing email
              <LoaderCircle aria-hidden="true" className="animate-spin" size={16} />
            </>
          ) : (
            <>
              Prepare email
              <ArrowUpRight aria-hidden="true" size={16} />
            </>
          )}
        </button>
        <p className="form-hint">Your message is opened in your email app; it is not sent by this site.</p>
      </div>

      {notice ? (
        <p
          className={`form-notice ${notice.kind === "error" ? "is-error" : "is-info"}`}
          role={notice.kind === "error" ? "alert" : "status"}
        >
          {notice.text}
        </p>
      ) : null}
    </form>
  );
}
