import { Award, BookOpen, HeartHandshake, Leaf, ShieldCheck, Users, type LucideIcon } from "lucide-react";
import { Section, SectionHeading } from "@/components/Section";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { COURSES, WHY } from "@/content";
import { SITE } from "@/config";

export function Academy() {
  return (
    <Section id="academy" className="bg-honey-50">
      <SectionHeading eyebrow="Makizi Academy" title="Learn beekeeping at your own pace">
        Video lessons, quizzes and certificates, all in one place.
      </SectionHeading>

      <div className="grid gap-6 md:grid-cols-3">
        {COURSES.map((c) => (
          <Card key={c.title} className="flex flex-col overflow-hidden">
            <div className="flex h-36 items-center justify-center bg-gradient-to-br from-honey-300 to-honey-600 text-bark-900">
              <BookOpen size={40} aria-hidden="true" />
            </div>
            <CardContent className="flex flex-1 flex-col">
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide">
                <span className="text-honey-800">{c.level}</span>
                <span className="rounded-full bg-honey-100 px-2 py-0.5 text-bark-800">
                  {c.price}
                </span>
              </div>
              <h3 className="mt-3 text-lg font-bold">{c.title}</h3>
              <p className="mt-2 text-bark-700">{c.text}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <ul className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-medium text-bark-800">
        <li className="flex items-center gap-2">
          <Award size={18} className="text-honey-700" /> Verifiable certificates
        </li>
        <li className="flex items-center gap-2">
          <BookOpen size={18} className="text-honey-700" /> Track your progress
        </li>
        <li className="flex items-center gap-2">
          <Users size={18} className="text-honey-700" /> One account for shop and Academy
        </li>
      </ul>

      <div className="mt-8 text-center">
        <Button asChild size="lg">
          <a href={SITE.academyUrl}>Visit Makizi Academy</a>
        </Button>
      </div>
    </Section>
  );
}

const WHY_ICONS: Record<string, LucideIcon> = {
  pure: ShieldCheck,
  people: Users,
  learn: BookOpen,
  impact: HeartHandshake,
};

export function WhyMakizi() {
  return (
    <Section>
      <SectionHeading eyebrow="Why Makizi" title="What sets us apart" />
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {WHY.map((w) => {
          const Icon = WHY_ICONS[w.icon] ?? Leaf;
          return (
            <div key={w.title} className="text-center">
              <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-honey-100 text-honey-800">
                <Icon size={26} />
              </div>
              <h3 className="text-lg font-bold">{w.title}</h3>
              <p className="mt-2 text-bark-700">{w.text}</p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
