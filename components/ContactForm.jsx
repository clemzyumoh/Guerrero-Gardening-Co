"use client";
import { useState } from "react";
import { send } from "@/lib/submit";
import { forms } from "@/lib/data";
const field =
  "w-full border border-forest bg-transparent px-6 py-5 text-sm outline-none focus:ring-2 focus:ring-forest/40";
export default function ContactForm() {
  const [status, setStatus] = useState("idle");
  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    const ok = await send(forms.contact, form).catch(() => false);
    setStatus(ok ? "ok" : "error");
    if (ok) form.reset();
  }
  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <input
        name="first_name"
        required
        placeholder="First name"
        aria-label="First name"
        className={field}
      />
      <input
        name="last_name"
        required
        placeholder="Last name"
        aria-label="Last name"
        className={field}
      />
      <input
        name="email"
        type="email"
        required
        placeholder="Email"
        aria-label="Email"
        className={field}
      />
      <textarea
        name="message"
        required
        rows={8}
        placeholder="Message"
        aria-label="Message"
        className={field}
      />
      <button disabled={status === "sending"} className="btn w-full py-5">
        {status === "sending" ? "Sending..." : "Send message"}
      </button>
      <p role="status" className="text-sm">
        {status === "ok" && "Thanks, we got your message and will reply soon."}
        {status === "error" &&
          "Something went wrong. Please try again or call us."}
      </p>
    </form>
  );
}
