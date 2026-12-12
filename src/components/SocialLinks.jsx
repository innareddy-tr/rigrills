import { FaFacebookF, FaInstagram, FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import { FACEBOOK_HREF, INSTAGRAM_HREF, WHATSAPP_HREF, PHONE_HREF } from "@/lib/contact";

export const SOCIALS = [
  { label: "Facebook", href: FACEBOOK_HREF, Icon: FaFacebookF, color: "bg-[#1877f2]" },
  { label: "Instagram", href: INSTAGRAM_HREF, Icon: FaInstagram, color: "bg-[linear-gradient(45deg,#f9ce34,#ee2a7b,#6228d7)]" },
  { label: "WhatsApp", href: WHATSAPP_HREF, Icon: FaWhatsapp, color: "bg-[#25d366]" },
  { label: "Call us", href: PHONE_HREF, Icon: FaPhoneAlt, color: "bg-ink" },
];

const external = (href) =>
  href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};

// Floating stack in the bottom-right corner of every public page.
export function SocialDock() {
  return (
    <div className="fixed bottom-4 right-2.5 sm:bottom-5 sm:right-3 z-50 flex flex-col gap-2.5">
      {SOCIALS.map(({ label, href, Icon, color }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          {...external(href)}
          className={`group relative flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full ${color} text-white shadow-lg shadow-ink/20 ring-2 ring-white transition-transform duration-200 hover:scale-110`}
        >
          <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
          <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-md bg-ink px-2.5 py-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100 sm:block">
            {label}
          </span>
        </a>
      ))}
    </div>
  );
}

// Plain icon row for the footer and contact section.
export function SocialRow({ className = "" }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {SOCIALS.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          {...external(href)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-panel text-ink ring-1 ring-ink/5 transition-colors hover:bg-violet-600 hover:text-white"
        >
          <Icon className="h-4 w-4" />
        </a>
      ))}
    </div>
  );
}
