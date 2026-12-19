import { useState } from "react";
import Reveal from "../ui/Reveal";
import { formEndpoint } from "../../data/site";

const field =
  "h-[50px] w-full rounded border border-neutral-300 bg-[#faf9f7] px-4 text-[15px] outline-none transition-colors focus:border-brand";

const Label = ({ htmlFor, children }) => (
  <label htmlFor={htmlFor} className="mb-1.5 block text-[13px] font-bold tracking-wide">{children}</label>
);

export default function ContactForm() {
  const [status, setStatus] = useState("idle");

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(formEndpoint, {
        method: "POST",
        body: new FormData(form),
      });
      const result = await res.json();
      if (!res.ok || result.success !== true) {
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <Reveal v="left">
      <form onSubmit={onSubmit} aria-busy={status === "sending"} className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xl shadow-neutral-900/5 md:p-10">
        <div className="mb-8">
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.18em] text-brand">Start a conversation</p>
          <h2 className="mb-2 text-3xl font-extrabold tracking-tight">Tell us what you need.</h2>
          <p className="text-neutral-500">Share a few details and we’ll be ready to discuss your requirement.</p>
        </div>

        <div className="sr-only" aria-hidden="true">
          <Label htmlFor="contact-website">Leave this field empty</Label>
          <input id="contact-website" name="website" type="text" tabIndex="-1" autoComplete="off" />
        </div>

        <div className="mb-4 grid gap-4 sm:grid-cols-2">
          <div><Label htmlFor="contact-name">Full name</Label><input id="contact-name" name="name" autoComplete="name" required placeholder="Your name" className={field} /></div>
          <div><Label htmlFor="contact-company">Company</Label><input id="contact-company" name="company" autoComplete="organization" placeholder="Company / organization" className={field} /></div>
        </div>

        <div className="mb-4 grid gap-4 sm:grid-cols-2">
          <div><Label htmlFor="contact-email">Email</Label><input id="contact-email" name="email" type="email" autoComplete="email" required placeholder="you@company.com" className={field} /></div>
          <div><Label htmlFor="contact-phone">Phone</Label><input id="contact-phone" name="phone" type="tel" autoComplete="tel" placeholder="Your phone number" className={field} /></div>
        </div>

        <div className="mb-4">
          <Label htmlFor="contact-service">Service needed</Label>
          <select id="contact-service" name="service" defaultValue="" className={field}>
            <option value="" disabled>Select a service</option>
            <option>Oil &amp; Gas Services</option>
            <option>Construction</option>
            <option>Procurement &amp; Supply</option>
            <option>Other</option>
          </select>
        </div>

        <div className="mb-6">
          <Label htmlFor="contact-message">Message</Label>
          <textarea
            id="contact-message"
            name="message"
            required
            placeholder="Tell us about your requirement…"
            className={`${field} h-36 resize-none py-3`}
          />
        </div>

        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-lg bg-brand px-8 py-3.5 font-bold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>

        {status === "sent" && (
          <p className="mt-4 font-semibold text-green-700" role="status" aria-live="polite">Thank you — your message has been sent.</p>
        )}
        {status === "error" && (
          <p className="mt-4 font-semibold text-red-600" role="alert" aria-live="assertive">
            We couldn’t send your message. Please try again or contact us directly.
          </p>
        )}
      </form>
    </Reveal>
  );
}