'use client'
import React, { useEffect, useState } from 'react';
import { FaInstagram, FaWhatsapp, FaLinkedinIn } from 'react-icons/fa'; // Importing social icons from react-icons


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

  return (
    <section id="contact" className="rounded-4xl shadow py-16 lg:py-24 bg-gradient-to-r from-teal-50 to-sky-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col-reverse md:flex-row gap-8">
         
        {/* Left Section - Contact Info & Service Areas */}
          <div className="space-y-8">
            {/* Contact Info Card */}
            <div className="rounded-2xl bg-white  p-6 border border-gray-200">
              <h4 className="text-lg font-semibold text-teal-700">Contact Info</h4>
              <p className="mt-2 text-sm text-gray-600">+91 9676282296</p>
              <p className="text-sm text-gray-600">reddyantibirdsolutions@gmai.com </p>
            </div>

            {/* Service Areas Card */}
            <div className="rounded-2xl bg-white  p-6 border border-gray-200">
              <h4 className="text-lg font-semibold text-teal-700">Service Areas</h4>
              <p className="mt-2 text-sm text-gray-600">Bengaluru · Hyderabad · Mumbai · Pune · Chennai</p>
            </div>

            {/* Social Links Card */}
            <div className="rounded-2xl bg-white  p-6 border border-gray-200">
              <h4 className="text-lg font-semibold text-teal-700">Connect with Us</h4>
              <div className="mt-3 space-x-4 flex">
                <a
                  href="https://wa.me/+919676282296"
                  className="text-teal-700 hover:text-teal-800 transition-colors"
                  aria-label="Chat with us on WhatsApp"
                >
                  <FaWhatsapp className='h-5 w-5'/>
                </a>
                <a
                  href="https://www.instagram.com/invisiblegrills/"
                  className="text-teal-700 hover:text-teal-800 transition-colors"
                  aria-label="Follow us on Instagram"
                >
                  <FaInstagram className='h-5 w-5'/>

                </a>
                <a
                  href="https://www.linkedin.com/company/invisiblegrills/"
                  className="text-teal-700 hover:text-teal-800 transition-colors"
                  aria-label="Follow us on LinkedIn"
                >
                  <FaLinkedinIn className='h-5 w-5'/>
                </a>
              </div>
            </div>
          </div>
        {/* Right Section - Form */}
          <div className="space-y-8">
            <h3 className="text-3xl sm:text-4xl font-semibold text-teal-700">Request a Free Site Visit</h3>
            <p className="text-lg text-gray-600">
              Share your details, and our team will get back to you with a personalized quote.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {/* Name Field */}
              <div className="sm:col-span-1">
                <label className="block text-sm font-medium text-gray-700">Full Name</label>
                <input
                  type="text"
                  name="name"
                  className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                  placeholder="MS Dhoni"
                  value={form.name}
                  onChange={handleChange}
                  required
                  disabled={loading}
                />
              </div>

              {/* Phone Field */}
              <div className="sm:col-span-1">
                <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                  placeholder="+91 9676282296"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  disabled={loading}
                />
              </div>

              {/* City Field */}
              <div className="sm:col-span-1">
                <label className="block text-sm font-medium text-gray-700">City</label>
                <input
                  type="text"
                  name="city"
                  className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                  placeholder="Chennai"
                  value={form.city}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>

              {/* Message Field */}
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Message</label>
                <textarea
                  rows={4}
                  name="message"
                  className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                  placeholder="Tell us about your balcony/window size or requirements..."
                  value={form.message}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>

              {/* Submit Button */}
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full sm:w-auto justify-center rounded-lg bg-teal-700 px-6 py-3 text-sm font-medium text-white hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? 'Sending...' : 'Submit Request'}
                </button>
              </div>
            </form>
            {status.message && (
              <div className={`text-sm ${status.type === 'success' ? 'text-teal-700' : 'text-red-600'}`}>
                {status.message}
              </div>
            )}
          </div>

          
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
