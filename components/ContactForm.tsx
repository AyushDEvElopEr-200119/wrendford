"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { site } from "@/lib/site";

type Fields = { name: string; email: string; phone: string; subject: string; message: string };
const empty: Fields = { name: "", email: "", phone: "", subject: "", message: "" };

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="text-[11px] font-semibold uppercase tracking-[0.18em] text-faint">{label}</label>
      {children}
      {error && <p className="mt-1.5 text-sm text-red-600">{error}</p>}
    </div>
  );
}

export default function ContactForm() {
  const [values, setValues] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [sent, setSent] = useState(false);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));

  const validate = () => {
    const e: typeof errors = {};
    if (!values.name.trim()) e.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(values.email)) e.email = "Please enter a valid email.";
    if (values.phone && !/^[+\d][\d\s-]{6,}$/.test(values.phone)) e.phone = "Please enter a valid phone number.";
    if (!values.subject.trim()) e.subject = "Please add a subject.";
    if (values.message.trim().length < 10) e.message = "Tell us a little more (10+ characters).";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // No backend yet: this opens the visitor's email app with the message pre-filled.
  // Swap for an API route / form service (e.g. Resend, Formspree) when ready.
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const body = `Name: ${values.name}\nEmail: ${values.email}\nPhone: ${values.phone || "-"}\n\n${values.message}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    setValues(empty);
  };

  if (sent) {
    return (
      <div className="flex h-full flex-col items-start justify-center rounded-2xl bg-surface-2 p-10">
        <CheckCircle2 className="h-14 w-14 text-accent-500" />
        <h3 className="mt-5 text-3xl font-semibold tracking-tight text-navy">Thank you!</h3>
        <p className="mt-2 max-w-sm text-muted">
          Your message is ready in your email app. We usually respond within 24 business hours.
        </p>
        <button onClick={() => setSent(false)} type="button" className="mt-6 text-sm font-semibold text-navy underline underline-offset-4">
          Send another message
        </button>
      </div>
    );
  }

  const input =
    "mt-1 w-full border-0 border-b border-navy/20 bg-transparent px-0 py-3 text-lg text-navy transition-colors placeholder:text-faint/70 focus:border-navy focus:outline-none focus:ring-0";

  return (
    <form onSubmit={onSubmit} noValidate>
      <h2 className="text-3xl font-semibold tracking-[-0.03em] text-navy sm:text-4xl">Send us a message</h2>
      <p className="mt-3 text-muted">Fill out the form and our team will get back to you.</p>

      <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
        <Field id="name" error={errors.name} label="Name *">
          <input id="name" className={input} placeholder="Your full name" value={values.name} onChange={set("name")} autoComplete="name" />
        </Field>
        <Field id="email" error={errors.email} label="Email *">
          <input id="email" type="email" className={input} placeholder="you@company.com" value={values.email} onChange={set("email")} autoComplete="email" />
        </Field>
        <Field id="phone" error={errors.phone} label="Phone">
          <input id="phone" type="tel" className={input} placeholder="+91 ..." value={values.phone} onChange={set("phone")} autoComplete="tel" />
        </Field>
        <Field id="subject" error={errors.subject} label="Subject *">
          <input id="subject" className={input} placeholder="How can we help?" value={values.subject} onChange={set("subject")} />
        </Field>
        <div className="sm:col-span-2">
          <Field id="message" error={errors.message} label="Message *">
            <textarea id="message" rows={5} className={`${input} resize-y`} placeholder="Tell us about your project..." value={values.message} onChange={set("message")} />
          </Field>
        </div>
      </div>

      <button
        type="submit"
        className="group mt-10 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-navy px-8 py-4 text-sm font-semibold text-white transition-colors duration-300 hover:bg-accent-500 sm:w-auto"
      >
        Send message <Send className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </button>
    </form>
  );
}
