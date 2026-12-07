"use client";
import { useState } from "react";
import { send } from "@/lib/submit";
import { forms } from "@/lib/data";
export default function NewsletterForm() {
  const [status, setStatus] = useState("idle");
  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const ok = await send(forms.newsletter, form).catch(() => false);
    setStatus(ok ? "ok" : "error");
    if (ok) form.reset();
  }
  return (
    <div className="mt-8">
      <form onSubmit={onSubmit} className="flex bg-mist p-1">
        <input
          name="email"
          type="email"
          required
          aria-label="Email address"
          placeholder="Enter your email address"
          className="w-full bg-transparent px-4 py-4 text-sm outline-none"
        />
        <button
          className="m-2 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white"
          aria-label="Subscribe">
          ↗
        </button>
      </form>
      <p role="status" className="mt-2 text-sm">
        {status === "ok"
          ? "You're subscribed."
          : status === "error"
            ? "Could not subscribe. Please try again."
            : ""}
      </p>
    </div>
  );
}
