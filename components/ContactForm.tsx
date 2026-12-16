"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import PhoneInput, {
  isPossiblePhoneNumber,
  type Value as PhoneValue,
} from "react-phone-number-input";
import enLabels from "react-phone-number-input/locale/en";
import { useRouter } from "@/i18n/navigation";
import PhoneCountrySelect from "./PhoneCountrySelect";
import "react-phone-number-input/style.css";

type InquiryType = "cowork" | "rental" | "other";
type CoworkPlan = "daily" | "weekly" | "monthly" | "yearly";
type RentalMode = "oneTime" | "standing";

const fieldClass =
  "w-full rounded-xl border border-neutral-200 bg-stone-soft px-4 py-3 text-neutral-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20";

const selectClass = `${fieldClass} FormSelect pr-11`;

export default function ContactForm() {
  const t = useTranslations("form");
  const locale = useLocale();
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState<PhoneValue | undefined>();
  const [message, setMessage] = useState("");
  const [inquiryType, setInquiryType] = useState<InquiryType | "">("");
  const [coworkPlan, setCoworkPlan] = useState<CoworkPlan | "">("");
  const [rentalMode, setRentalMode] = useState<RentalMode | "">("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredDateTime, setPreferredDateTime] = useState("");
  const [durationHours, setDurationHours] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [phoneError, setPhoneError] = useState(false);

  const handleTypeChange = (next: InquiryType) => {
    setInquiryType(next);
    setCoworkPlan("");
    setRentalMode("");
    setPreferredDate("");
    setPreferredDateTime("");
    setDurationHours("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!phone || !isPossiblePhoneNumber(phone)) {
      setPhoneError(true);
      return;
    }

    setPhoneError(false);
    setStatus("loading");

    try {
      const res = await fetch("/api/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          message,
          inquiryType,
          coworkPlan: inquiryType === "cowork" ? coworkPlan : undefined,
          rentalMode: inquiryType === "rental" ? rentalMode : undefined,
          preferredDate:
            inquiryType === "cowork" ? preferredDate || undefined : undefined,
          preferredDateTime:
            inquiryType === "rental"
              ? preferredDateTime || undefined
              : undefined,
          durationHours:
            inquiryType === "rental" ? durationHours || undefined : undefined,
          locale,
        }),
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
          autoComplete="name"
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
          autoComplete="email"
          required
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="phone" className="mb-2 block text-sm font-semibold">
          {t("phone")}
        </label>
        <PhoneInput
          id="phone"
          defaultCountry="HR"
          labels={enLabels}
          countrySelectComponent={PhoneCountrySelect}
          countrySelectProps={{
            searchPlaceholder: t("countrySearch"),
            noResultsLabel: t("countryNoResults"),
          }}
          value={phone}
          onChange={(value) => {
            setPhone(value);
            if (phoneError) setPhoneError(false);
          }}
          numberInputProps={{
            className:
              "min-w-0 flex-1 border-0 bg-transparent py-3 pr-4 text-neutral-900 outline-none placeholder:text-neutral-400",
            required: true,
            name: "phone",
            autoComplete: "tel",
            placeholder: "91 234 5678",
          }}
          className="PhoneInput--brand flex w-full items-center rounded-xl border border-neutral-200 bg-stone-soft transition focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/20"
        />
        {phoneError ? (
          <p className="mt-1.5 text-sm text-brand">{t("phoneInvalid")}</p>
        ) : null}
      </div>

      <div className="md:col-span-2">
        <label htmlFor="inquiryType" className="mb-2 block text-sm font-semibold">
          {t("inquiryType")}
        </label>
        <select
          id="inquiryType"
          name="inquiryType"
          className={selectClass}
          value={inquiryType}
          required
          onChange={(e) => handleTypeChange(e.target.value as InquiryType)}
        >
          <option value="" disabled>
            {t("inquiryTypePlaceholder")}
          </option>
          <option value="cowork">{t("typeCowork")}</option>
          <option value="rental">{t("typeRental")}</option>
          <option value="other">{t("typeOther")}</option>
        </select>
      </div>

      {inquiryType === "cowork" ? (
        <>
          <div>
            <label htmlFor="coworkPlan" className="mb-2 block text-sm font-semibold">
              {t("coworkPlan")}
            </label>
            <select
              id="coworkPlan"
              name="coworkPlan"
              className={selectClass}
              value={coworkPlan}
              required
              onChange={(e) => setCoworkPlan(e.target.value as CoworkPlan)}
            >
              <option value="" disabled>
                {t("coworkPlanPlaceholder")}
              </option>
              <option value="daily">{t("planDaily")}</option>
              <option value="weekly">{t("planWeekly")}</option>
              <option value="monthly">{t("planMonthly")}</option>
              <option value="yearly">{t("planYearly")}</option>
            </select>
          </div>

          <div>
            <label htmlFor="preferredDate" className="mb-2 block text-sm font-semibold">
              {t("preferredDate")}
            </label>
            <input
              id="preferredDate"
              name="preferredDate"
              type="date"
              className={fieldClass}
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
            />
          </div>
        </>
      ) : null}

      {inquiryType === "rental" ? (
        <>
          <div>
            <label htmlFor="rentalMode" className="mb-2 block text-sm font-semibold">
              {t("rentalMode")}
            </label>
            <select
              id="rentalMode"
              name="rentalMode"
              className={selectClass}
              value={rentalMode}
              required
              onChange={(e) => setRentalMode(e.target.value as RentalMode)}
            >
              <option value="" disabled>
                {t("rentalModePlaceholder")}
              </option>
              <option value="oneTime">{t("rentalOneTime")}</option>
              <option value="standing">{t("rentalStanding")}</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="preferredDateTime"
              className="mb-2 block text-sm font-semibold"
            >
              {t("preferredDateTime")}
            </label>
            <input
              id="preferredDateTime"
              name="preferredDateTime"
              type="datetime-local"
              className={fieldClass}
              value={preferredDateTime}
              onChange={(e) => setPreferredDateTime(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="durationHours" className="mb-2 block text-sm font-semibold">
              {t("durationHours")}
            </label>
            <input
              id="durationHours"
              name="durationHours"
              type="number"
              min={1}
              max={24}
              step={1}
              inputMode="numeric"
              className={fieldClass}
              value={durationHours}
              placeholder={t("durationHoursPlaceholder")}
              onChange={(e) => setDurationHours(e.target.value)}
            />
          </div>
        </>
      ) : null}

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
