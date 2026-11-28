import { ArrowUpRight, Download, Mail, MapPin } from "lucide-react";
import { siteConfig, whatsappLink } from "@/config/site";
import { ContactForm } from "@/components/contact/ContactForm";
import { LinkedInIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { buttonClasses } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Contact() {
  const channels = [
    {
      label: "E-mail",
      value: siteConfig.contact.email,
      href: `mailto:${siteConfig.contact.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: "LinkedIn",
      value: "Connect on LinkedIn",
      href: siteConfig.contact.linkedin,
      icon: LinkedInIcon,
      external: true,
    },
    {
      label: "WhatsApp",
      value: "Chat on WhatsApp",
      href: whatsappLink(),
      icon: WhatsAppIcon,
      external: true,
    },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-sand-50 py-24 sm:py-32">
      <div className="container-page grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <SectionHeading
            id="contact-title"
            eyebrow="Contact"
            title="Let's talk about your next landscape."
            description="Open to projects, consultancy and senior roles with contractors, consultants, hotels and resorts."
          />

          <Reveal delay={0.1}>
            <ul className="mt-10 grid gap-3">
              {channels.map(({ label, value, href, icon: Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-4 rounded-2xl bg-ivory p-4 ring-1 ring-forest-900/10 transition-all duration-300 hover:-translate-y-0.5 hover:ring-forest-700/40 hover:shadow-lg hover:shadow-forest-900/5"
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-forest-800 text-sand-100">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-sand-600">{label}</span>
                      <span className="block truncate font-medium text-forest-900">{value}</span>
                    </span>
                    <ArrowUpRight
                      className="size-4 text-ink-soft transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden
                    />
                    {external && <span className="sr-only">(opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15} className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center">
            <a href={siteConfig.cvPath} download className={buttonClasses("outline")}>
              <Download className="size-4" aria-hidden /> Download CV
            </a>
            <p className="flex items-center gap-2 text-sm text-ink-soft">
              <MapPin className="size-4 text-sand-600" aria-hidden /> {siteConfig.contact.location}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="relative rounded-[2rem] bg-ivory p-6 shadow-xl shadow-forest-900/5 ring-1 ring-forest-900/10 sm:p-10">
          <h3 className="text-2xl font-medium text-forest-900">Send a message</h3>
          <p className="mt-2 mb-8 text-sm text-ink-soft">I usually reply within one to two working days.</p>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
