import React from "react";
import { FiMapPin, FiClock, FiPhone } from "react-icons/fi";
import CommonHero from "@/components/CommonHero";
import ContactUs from "@/components/ContactUs";
import FAQ from "@/components/FAQ";
import GsapReveal from "@/components/GsapReveal";
import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from "@/lib/contact";

const ADDRESS = "1-2-101/3/1, Budwel, Rajendranagar, Hyderabad, 500030";

const cards = [
  {
    Icon: FiMapPin,
    title: "Office",
    text: ADDRESS,
    link: "Open in Google Maps",
    href: `https://maps.google.com/?q=${encodeURIComponent(ADDRESS)}`,
    tone: "bg-tangerine",
  },
  { Icon: FiClock, title: "Hours", text: "Monday to Saturday, 9:30 AM to 6:30 PM", link: "Message us on WhatsApp", href: WHATSAPP_HREF, tone: "bg-bubblegum" },
  { Icon: FiPhone, title: "Call us", text: PHONE_DISPLAY, link: "Call now", href: PHONE_HREF, tone: "bg-violet-600" },
];

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-paper flex flex-col">
      <main className="flex-1">
        <CommonHero
          eyebrow="Contact"
          title="Let's secure your balcony"
          subtitle="Have a question or need a quote? Our team is here to help."
          primaryCta={{ label: "Call now", href: PHONE_HREF }}
          secondaryCta={{ label: "WhatsApp us", href: WHATSAPP_HREF }}
          mediaSrc="/images/site/contact-hero.png"
          mediaAlt="Customer support consultant at a desk"
        />

        <section className="pt-16 lg:pt-24">
          <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
            {cards.map(({ Icon, title, text, link, href, tone }) => (
              <div key={title} className={`flex flex-col rounded-3xl p-7 text-white ${tone}`}>
                <Icon className="h-7 w-7" />
                <h2 className="mt-8 text-2xl">{title}</h2>
                <p className="mt-2 text-sm text-white/85">{text}</p>
                <a
                  href={href}
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="mt-auto pt-6 text-sm underline underline-offset-4"
                >
                  {link}
                </a>
              </div>
            ))}
          </div>
        </section>

        <GsapReveal>
          <ContactUs />
        </GsapReveal>

        <GsapReveal>
          <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <iframe
              title="Office location"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3808.595632196084!2d78.40162287516372!3d17.335048783543254!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb961f27be91a5%3A0x3007c31c87f23668!2s1-2-99%2C%20Saikrishna%20Colony%2C%20Sri%20Krishna%20Colony%2C%20Langar%20House%2C%20Budwel%2C%20Hyderabad%2C%20Telangana%20500030!5e0!3m2!1sen!2sin!4v1762706129181!5m2!1sen!2sin"
              className="aspect-[4/3] w-full rounded-3xl border-0 sm:aspect-[21/9]"
            />
          </section>
        </GsapReveal>

        <GsapReveal>
          <FAQ />
        </GsapReveal>
      </main>
    </div>
  );
};

export default ContactPage;
