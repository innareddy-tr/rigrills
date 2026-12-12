'use client'
import React, { useEffect, useState } from 'react';
import { SocialRow } from '@/components/SocialLinks';
import { EMAIL, PHONE_DISPLAY, PHONE_HREF, CITIES } from '@/lib/contact';


const ContactUs = () => {
  const [form, setForm] = useState({ name: '', phone: '', city: '', message: '' });
  const [status, setStatus] = useState({ type: null, message: '' });
  const [loading, setLoading] = useState(false);
  const COOLDOWN_MS = 2 * 60 * 1000; // 2 minutes between submissions

  useEffect(() => {
    const last = Number(localStorage.getItem('contact_last_sent') || 0);
    if (last && Date.now() - last < COOLDOWN_MS) {
      setStatus({ type: 'info', message: 'You recently sent a request. Please wait a moment before sending again.' });
    }
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: null, message: '' });

    const last = Number(localStorage.getItem('contact_last_sent') || 0);
    if (last && Date.now() - last < COOLDOWN_MS) {
      setStatus({ type: 'error', message: 'Please wait a little before submitting again.' });
      return;
    }

    if (!form.name.trim() || !form.phone.trim()) {
      setStatus({ type: 'error', message: 'Name and phone are required.' });
      return;
    }

    try {
      setLoading(true);
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Failed to send message');
      }

      localStorage.setItem('contact_last_sent', String(Date.now()));
      setStatus({ type: 'success', message: 'Request sent. We will contact you soon.' });
      setForm({ name: '', phone: '', city: '', message: '' });
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Something went wrong. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const field =
    'mt-1.5 w-full rounded-xl border border-ink/10 bg-white px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-violet-600 transition-shadow';

  return (
    <section id="contact" className="bg-paper py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 lg:grid-cols-[2fr_3fr]">
          <div className="flex flex-col rounded-3xl bg-violet-600 p-7 text-white sm:p-9">
            <h2 className="text-4xl leading-[1.05] sm:text-5xl">Request a free site visit</h2>
            <p className="mt-4 text-sm text-white/80">
              Share your details and our team will get back to you with a quote for your space.
            </p>
            <dl className="mt-10 space-y-5 text-sm">
              <div>
                <dt className="text-white/60">Phone</dt>
                <dd className="mt-1 text-2xl"><a href={PHONE_HREF}>{PHONE_DISPLAY}</a></dd>
              </div>
              <div>
                <dt className="text-white/60">Email</dt>
                <dd className="mt-1 break-all"><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd>
              </div>
              <div>
                <dt className="text-white/60">Service areas</dt>
                <dd className="mt-1">{CITIES.join(' · ')}</dd>
              </div>
            </dl>
            <SocialRow className="mt-auto pt-10" />
          </div>

          <div className="rounded-3xl bg-panel p-7 sm:p-9">
            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <label className="block text-sm text-ink/70">
                Full name
                <input type="text" name="name" className={field} placeholder="Your name" value={form.name} onChange={handleChange} required disabled={loading} />
              </label>
              <label className="block text-sm text-ink/70">
                Phone number
                <input type="tel" name="phone" className={field} placeholder="10-digit mobile number" value={form.phone} onChange={handleChange} required disabled={loading} />
              </label>
              <label className="block text-sm text-ink/70 sm:col-span-2">
                City
                <input type="text" name="city" className={field} placeholder="Hyderabad" value={form.city} onChange={handleChange} disabled={loading} />
              </label>
              <label className="block text-sm text-ink/70 sm:col-span-2">
                Message
                <textarea rows={5} name="message" className={field} placeholder="Tell us about your balcony or window size and what you need" value={form.message} onChange={handleChange} disabled={loading} />
              </label>
              <div className="sm:col-span-2">
                <button type="submit" disabled={loading} className="w-full rounded-lg bg-ink px-7 py-3.5 text-sm text-white transition-colors hover:bg-violet-600 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto">
                  {loading ? 'Sending...' : 'Submit request'}
                </button>
              </div>
            </form>
            {status.message && (
              <p className={`mt-4 text-sm ${status.type === 'error' ? 'text-red-600' : 'text-violet-700'}`}>{status.message}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
