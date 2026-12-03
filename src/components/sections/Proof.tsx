import { Quote } from "lucide-react";
import { Section, SectionHeading } from "@/components/Section";
import { Card, CardContent } from "@/components/ui/card";
import { GALLERY, POSTS, TESTIMONIALS } from "@/content";

export function Testimonials() {
  return (
    <Section className="bg-white">
      <SectionHeading eyebrow="Kind words" title="What people say about Makizi" />
      <div className="grid gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((t) => (
          <Card key={t.quote} className="bg-honey-50">
            <CardContent>
              <Quote className="text-honey-500" size={28} aria-hidden="true" />
              <p className="mt-3 text-bark-800">{t.quote}</p>
              <p className="mt-5 font-semibold text-bark-800">{t.name}</p>
              <p className="text-sm text-bark-700">{t.role}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}

export function Gallery() {
  return (
    <Section>
      <SectionHeading eyebrow="Gallery" title="Life at Makizi" />
      <div className="grid auto-rows-[9rem] grid-cols-2 gap-4 md:auto-rows-[10rem] md:grid-cols-4">
        {GALLERY.map((g) => (
          <div
            key={g.label}
            className={`relative overflow-hidden rounded-2xl ${g.tone} ${g.span}`}
            role="img"
            aria-label={g.image ? g.label : `Placeholder photo: ${g.label}`}
          >
            {g.image && (
              <img
                src={g.image}
                alt=""
                className="absolute right-0 top-0 h-full w-auto max-w-none"
                loading="lazy"
              />
            )}
            <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-bark-800">
              {g.label}
            </span>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Blog() {
  return (
    <Section id="blog" className="bg-white">
      <SectionHeading eyebrow="Resources" title="Learn from the Makizi blog">
        Tips, honey education and news from our team.
      </SectionHeading>
      <div className="grid gap-6 md:grid-cols-3">
        {POSTS.map((p) => (
          <Card key={p.title} className="overflow-hidden">
            <div className="h-32 bg-gradient-to-br from-honey-100 to-honey-300" aria-hidden="true" />
            <CardContent>
              <p className="text-xs font-semibold uppercase tracking-wide text-leaf-600">
                {p.category}
              </p>
              <h3 className="mt-2 text-lg leading-snug text-bark-800">{p.title}</h3>
              <p className="mt-2 text-sm text-bark-700">{p.text}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
