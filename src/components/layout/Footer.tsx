import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { siteConfig, whatsappLink } from "@/config/site";
import { LinkedInIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();
  const socials = [
    { label: "E-mail", href: `mailto:${siteConfig.contact.email}`, icon: Mail, external: false },
    { label: "LinkedIn", href: siteConfig.contact.linkedin, icon: LinkedInIcon, external: true },
    { label: "WhatsApp", href: whatsappLink(), icon: WhatsAppIcon, external: true },
  ];

  return (
    <footer className="bg-forest-950 text-sage-100/80 grain">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-sage-100/65">{siteConfig.description}</p>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-sand-200">Explore</h2>
          <ul className="mt-5 grid grid-cols-2 gap-3 text-sm">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-ivory">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-sand-200">Connect</h2>
          <ul className="mt-5 flex gap-3">
            {socials.map(({ label, href, icon: Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="grid size-11 place-items-center rounded-full border border-ivory/15 transition-all hover:border-sand-400 hover:text-sand-200"
                >
                  <Icon className="size-[18px]" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-sage-100/60">{siteConfig.contact.location}</p>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-page flex flex-col items-center justify-between gap-4 py-6 text-xs text-sage-100/50 sm:flex-row">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <a href="#top" className="inline-flex items-center gap-2 transition-colors hover:text-ivory">
            Back to top <ArrowUp className="size-3.5" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
