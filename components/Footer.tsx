import {
  Activity,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import { navLinks, services, clinicInfo } from "@/lib/data";

const socialLinks = [
  { label: "Facebook", href: "#", icon: Facebook },
  { label: "Instagram", href: "#", icon: Instagram },
  { label: "Twitter", href: "#", icon: Twitter },
  { label: "LinkedIn", href: "#", icon: Linkedin },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal-900 pt-16 text-warmwhite/80">
      <div className="container-clinic grid gap-12 pb-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <a
            href="#home"
            className="flex items-center gap-2 font-display text-lg font-bold text-warmwhite"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-mustard-400 text-charcoal-900">
              <Activity size={18} strokeWidth={2.5} />
            </span>
            VitalCore PT
          </a>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-warmwhite/60">
            Expert, compassionate physical therapy for every age and stage of
            recovery.
          </p>
          <div className="mt-6 flex gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-warmwhite/15 text-warmwhite/70 transition-colors hover:border-mustard-400 hover:text-mustard-400"
                >
                  <Icon size={17} />
                </a>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wide text-warmwhite">
            Quick Links
          </h3>
          <ul className="mt-5 space-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-warmwhite/65 transition-colors hover:text-mustard-400"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wide text-warmwhite">
            Services
          </h3>
          <ul className="mt-5 space-y-3">
            {services.slice(0, 5).map((service) => (
              <li key={service.id}>
                <a
                  href="#services"
                  className="text-sm text-warmwhite/65 transition-colors hover:text-mustard-400"
                >
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wide text-warmwhite">
            Contact
          </h3>
          <ul className="mt-5 space-y-4 text-sm text-warmwhite/65">
            <li className="flex items-start gap-2.5">
              <MapPin size={17} className="mt-0.5 flex-shrink-0 text-mustard-400" />
              {clinicInfo.address}
            </li>
            <li className="flex items-start gap-2.5">
              <Phone size={17} className="mt-0.5 flex-shrink-0 text-mustard-400" />
              <a href={`tel:${clinicInfo.phone.replace(/[^0-9+]/g, "")}`} className="hover:text-mustard-400">
                {clinicInfo.phone}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail size={17} className="mt-0.5 flex-shrink-0 text-mustard-400" />
              <a href={`mailto:${clinicInfo.email}`} className="hover:text-mustard-400">
                {clinicInfo.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-warmwhite/10 py-6">
        <div className="container-clinic flex flex-col items-center justify-between gap-3 text-xs text-warmwhite/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {clinicInfo.name}. All rights
            reserved.
          </p>
          <p>Designed with care for your recovery journey.</p>
        </div>
      </div>
    </footer>
  );
}
