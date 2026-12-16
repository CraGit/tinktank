"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";

export default function ContactForm() {
  const t = useTranslations("form");
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, message }),
      });

      if (!res.ok) {
        setStatus("error");
        return;
      }

      router.push("/message-sent");
    } catch {
      setStatus("error");
    }
  };

  const fieldClass =
    "w-full rounded-xl border border-neutral-200 bg-stone-soft px-4 py-3 text-neutral-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20";

  return (
    <form className="grid grid-cols-1 gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
      <div className="md:col-span-2">
        <label htmlFor="name" className="mb-2 block text-sm font-semibold">
          {t("name")}
        </label>
        <input
          id="name"
          name="name"
          className={fieldClass}
          value={name}
          type="text"
          required
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-semibold">
          {t("email")}
        </label>
        <input
          id="email"
          name="email"
          className={fieldClass}
          value={email}
          type="email"
          required
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="phone" className="mb-2 block text-sm font-semibold">
          {t("phone")}
        </label>
        <input
          id="phone"
          name="phone"
          className={fieldClass}
          value={phone}
          type="tel"
          required
          onChange={(e) => setPhone(e.target.value)}
        />
      </div>

      <div className="md:col-span-2">
        <label htmlFor="message" className="mb-2 block text-sm font-semibold">
          {t("message")}
        </label>
        <textarea
          id="message"
          name="message"
          className={`${fieldClass} h-40 resize-y md:h-48`}
          value={message}
          required
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      <div className="md:col-span-2 flex flex-wrap items-center gap-4">
        <button
          className="inline-flex items-center justify-center rounded-full bg-brand px-10 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-60"
          type="submit"
          disabled={status === "loading"}
        >
          {status === "loading" ? t("sending") : t("send")}
        </button>
        {status === "error" ? (
          <p className="text-sm text-brand">{t("error")}</p>
        ) : null}
      </div>
    </form>
  );
}
