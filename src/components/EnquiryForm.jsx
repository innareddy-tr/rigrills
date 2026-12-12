"use client";
import React, { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { CONCERNS } from "@/lib/concerns";
import { CITIES } from "@/lib/contact";

const WHATSAPP_NUMBER = "919676282296";
const DEFAULT_SERVICES = ["Invisible grills", "Anti-bird nets", "Balcony safety nets", "Ceiling cloth hangers"];
const TIMES = ["As soon as possible", "This week", "Next week", "Just exploring"];

const field =
  "mt-1.5 w-full rounded-xl border border-ink/15 bg-white px-4 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-violet-600";

// Builds a WhatsApp message from the answers. Nothing is stored or sent until the visitor presses Send there.
const EnquiryForm = ({ need = "" }) => {
  const [services, setServices] = useState(DEFAULT_SERVICES);
  const [sentLink, setSentLink] = useState("");
  const [form, setForm] = useState(() => ({
    name: "",
    phone: "",
    city: "",
    service: "",
    concern: CONCERNS.find((c) => c.key === need)?.title || "",
    time: TIMES[0],
    message: "",
  }));

  useEffect(() => {
    fetch("/api/service/")
      .then((r) => r.json())
      .then((data) => {
        if (data.success && data.data?.length) setServices(data.data.map((s) => s.title));
      })
      .catch((err) => console.error("Failed to fetch services for the enquiry form", err));
  }, []);

  const change = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const lines = [
      "Hello Reddy Anti Bird Solutions, I would like a quote.",
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `City / area: ${form.city}`,
      `Service: ${form.service}`,
      form.concern && `Protection from: ${form.concern}`,
      `Site visit: ${form.time}`,
      form.message && `Details: ${form.message}`,
    ].filter((line) => line !== "" ? Boolean(line) : true);
    const link = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    setSentLink(link);
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={submit} className="rounded-3xl bg-white p-6 text-ink shadow-2xl shadow-ink/30 sm:p-8">
      <h2 className="text-2xl">Get your free quote</h2>
      <p className="mt-1 text-sm text-ink/55">Fill this in and WhatsApp opens with your details ready to send.</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="text-sm">
          Full name *
          <input name="name" required value={form.name} onChange={change} autoComplete="name" placeholder="Your full name" className={field} />
        </label>
        <label className="text-sm">
          Phone / WhatsApp *
          <input
            name="phone"
            type="tel"
            required
            pattern="[0-9+ \-]{10,16}"
            title="Enter a 10-digit mobile number"
            value={form.phone}
            onChange={change}
            autoComplete="tel"
            placeholder="+91 98XXXXXXXX"
            className={field}
          />
        </label>
        <label className="text-sm">
          City / area *
          <input name="city" required list="enquiry-cities" value={form.city} onChange={change} placeholder="Hyderabad" className={field} />
          <datalist id="enquiry-cities">
            {CITIES.map((city) => <option key={city} value={city} />)}
          </datalist>
        </label>
        <label className="text-sm">
          Service required *
          <select name="service" required value={form.service} onChange={change} className={field}>
            <option value="" disabled>Choose a service</option>
            {services.map((s) => <option key={s}>{s}</option>)}
            <option>Not sure, please advise</option>
          </select>
        </label>
        <label className="text-sm">
          Protection from
          <select name="concern" value={form.concern} onChange={change} className={field}>
            <option value="">Choose one</option>
            {CONCERNS.map((c) => <option key={c.key}>{c.title}</option>)}
          </select>
        </label>
        <label className="text-sm">
          Site visit
          <select name="time" value={form.time} onChange={change} className={field}>
            {TIMES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        <label className="text-sm sm:col-span-2">
          Details
          <textarea name="message" rows={3} value={form.message} onChange={change} placeholder="Floor number, balcony or window size, anything else" className={field} />
        </label>
      </div>

      <button type="submit" className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#1f9d55] px-6 py-3.5 text-sm text-white transition-colors hover:bg-[#178246]">
        <FaWhatsapp className="h-4 w-4" /> Send enquiry on WhatsApp
      </button>
      <p className="mt-3 text-center text-xs text-ink/50">
        {sentLink ? (
          <>WhatsApp did not open? <a href={sentLink} target="_blank" rel="noopener noreferrer" className="text-violet-700 underline">Tap here</a>.</>
        ) : (
          "Nothing is sent until you press Send in WhatsApp."
        )}
      </p>
    </form>
  );
};

export default EnquiryForm;
