import {
  Boxes,
  FlaskConical,
  GraduationCap,
  Lightbulb,
  Sprout,
  type LucideIcon,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/Section";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SERVICES } from "@/content";
import { whatsappLink } from "@/config";

const ICONS: Record<string, LucideIcon> = {
  training: GraduationCap,
  apiary: Sprout,
  consultancy: Lightbulb,
  processing: FlaskConical,
  packaging: Boxes,
};

export function Services() {
  return (
    <Section id="services">
      <SectionHeading eyebrow="Services" title="Help for every stage of beekeeping">
        Beyond honey, we support people and businesses who want to work with bees.
      </SectionHeading>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s) => {
          const Icon = ICONS[s.icon];
          return (
            <Card key={s.title}>
              <CardContent>
                <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-honey-100 text-honey-800">
                  <Icon size={24} />
                </div>
                <h3 className="text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-bark-700">{s.text}</p>
              </CardContent>
            </Card>
          );
        })}
        <Card className="flex items-center border-dashed bg-honey-50">
          <CardContent className="w-full text-center">
            <p className="font-display text-lg font-bold">Need something specific?</p>
            <Button asChild className="mt-4" size="sm">
              <a href={whatsappLink("Hello Makizi, I have a service enquiry.")}>
                Make an enquiry
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
}

export function Impact() {
  return (
    <section className="hex-pattern bg-bark-800 py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-honey-300">
          Our story
        </p>
        <h2 className="mt-3 text-3xl font-bold text-honey-50 sm:text-5xl">
          Bees, people and a better future
        </h2>
        <p className="mt-6 text-lg text-honey-100/80">
          Bees feed crops, communities and families. Makizi exists to protect that work,
          share the skills behind it and open doors for people who want to build a
          livelihood from beekeeping.
        </p>
      </div>
    </section>
  );
}
