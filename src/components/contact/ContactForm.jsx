import { useState } from "react";
import Reveal from "../ui/Reveal";
import { formEndpoint } from "../../data/site";

const field =
  "h-[50px] w-full rounded border border-neutral-300 bg-[#faf9f7] px-4 text-[15px] outline-none transition-colors focus:border-brand";

const Label = ({ children }) => (
  <label className="mb-1.5 block text-[13px] font-bold tracking-wide">{children}</label>
);

export default function ContactForm() {
  const [status, setStatus] = useState("idle");

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!formEndpoint) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(formEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (res.ok) {
        form.reset();
        setStatus("sent");
      } else setStatus("error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <Reveal v="left">
      <form onSubmit={onSubmit} className="border-t-4 border-brand bg-white p-7 shadow-2xl md:p-11">
        <h2 className="mb-2 text-3xl font-extrabold">Send us a message</h2>
        <p className="mb-7 text-neutral-500">Fill in the form and we'll respond as soon as possible.</p>

        <div className="mb-4 grid gap-4 sm:grid-cols-2">
          <div><Label>FULL NAME</Label><input name="name" required placeholder="Your name" className={field} /></div>
          <div><Label>COMPANY</Label><input name="company" placeholder="Company / organization" className={field} /></div>
        </div>

        <div className="mb-4 grid gap-4 sm:grid-cols-2">
          <div><Label>EMAIL</Label><input name="email" type="email" required placeholder="you@company.com" className={field} /></div>
          <div><Label>PHONE</Label><input name="phone" type="tel" placeholder="+234 …" className={field} /></div>
        </div>

        <div className="mb-4">
          <Label>SERVICE NEEDED</Label>
          <select name="service" defaultValue="" className={field}>
            <option value="" disabled>Select a service</option>
            <option>Oil &amp; Gas Services</option>
            <option>Construction</option>
            <option>Procurement &amp; Supply</option>
            <option>Other</option>
          </select>
        </div>

        <div className="mb-6">
          <Label>MESSAGE</Label>
          <textarea
            name="message"
            required
            placeholder="Tell us about your requirement…"
            className={`${field} h-36 resize-none py-3`}
          />
        </div>

        <button
          disabled={status === "sending"}
          className="rounded bg-brand px-8 py-3.5 font-bold text-white transition-colors hover:bg-brand-dark disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>

        {status === "sent" && (
          <p className="mt-4 font-semibold text-green-700">Thank you — your message has been sent.</p>
        )}
        {status === "error" && (
          <p className="mt-4 font-semibold text-red-600">Something went wrong. Please try again.</p>
        )}
      </form>
    </Reveal>
  );
}