import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Logo } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { NAV_LINKS, SITE, whatsappLink } from "@/config";

export function CallToAction() {
  return (
    <section id="contact" className="scroll-mt-20 bg-honey-400 py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="text-3xl text-bark-900 sm:text-4xl">
          Ready to taste, learn or start your own apiary?
        </h2>
        <p className="mt-4 text-lg text-bark-800">
          Tell us what you need and we will point you in the right direction.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" variant="dark">
            <a href={whatsappLink()}>
              <MessageCircle /> Chat on WhatsApp
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={`mailto:${SITE.email}`}>
              <Mail /> Send an email
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-bark-800 text-honey-100/85">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <Logo light />
          <p className="mt-2 max-w-xs text-sm">
            A raw honey brand, beekeeping organization and learning platform.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="text-sm font-semibold text-honey-50">Explore</p>
          <ul className="mt-3 space-y-2 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a className="hover:text-honey-300" href={l.href}>
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a className="hover:text-honey-300" href={SITE.academyUrl}>
                academy.makizihoney.com
              </a>
            </li>
          </ul>
        </nav>
        <div>
          <p className="text-sm font-semibold text-honey-50">Contact</p>
          <ul className="mt-3 space-y-3 text-sm">
            <li className="flex gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-honey-400" />
              <span>{SITE.location}</span>
            </li>
            <li className="flex gap-2">
              <Phone size={16} className="mt-0.5 shrink-0 text-honey-400" />
              <a className="hover:text-honey-300" href={`tel:+${SITE.whatsappNumber}`}>
                {SITE.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-2">
              <Mail size={16} className="mt-0.5 shrink-0 text-honey-400" />
              <a className="hover:text-honey-300" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs">
        © {new Date().getFullYear()} Makizi Raw Honey. All rights reserved.
      </div>
    </footer>
  );
}
