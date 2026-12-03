import { ShoppingBag } from "lucide-react";
import { Section, SectionHeading } from "@/components/Section";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PRODUCTS } from "@/content";

export function About() {
  return (
    <Section id="about">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-3xl bg-honey-400 px-8 pt-8">
          <img
            src="/brand/honey-dipper.webp"
            alt="Honey dripping from a wooden dipper"
            className="mx-auto w-3/4"
            width={441}
            height={608}
            loading="lazy"
          />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-leaf-600">
            About Makizi
          </p>
          <h2 className="mt-3 text-3xl text-bark-800 sm:text-4xl">More than a honey seller</h2>
          <p className="mt-4 text-lg text-bark-700">
            Makizi raw honey comes from the nectar and pollen of plants in the forests of
            Southeast Nigeria. We sell it, we help people keep bees, and we teach what we
            know.
          </p>
          <p className="mt-4 text-bark-700">
            Everything starts at the hive and is built around trust, craft and opportunity.
            Makizi connects bees, education, products, services and community under one
            brand.
          </p>
        </div>
      </div>
    </Section>
  );
}

export function Products() {
  return (
    <Section id="shop" className="bg-white">
      <SectionHeading eyebrow="Shop" title="Raw honey, fresh from the hive">
        Four jar sizes, from a small taster to a family jar. Online checkout arrives with
        the store launch.
      </SectionHeading>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {PRODUCTS.map((p) => (
          <Card key={p.size} className="overflow-hidden">
            <div className="flex aspect-[4/5] items-center justify-center bg-honey-100 p-6">
              <img
                src={p.image}
                alt={`${p.name} ${p.size} jar label`}
                className="max-h-full w-auto drop-shadow-lg"
                width={p.w}
                height={p.h}
                loading="lazy"
              />
            </div>
            <CardContent className="flex items-center justify-between">
              <div>
                <h3 className="text-base text-bark-800">{p.name}</h3>
                <p className="text-sm text-bark-700">Raw honey</p>
              </div>
              <span className="rounded-full bg-leaf-100 px-3 py-1 text-sm font-semibold text-leaf-700">
                {p.size}
              </span>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-10 text-center">
        <Button size="lg" variant="dark" asChild>
          <a href="#contact">
            <ShoppingBag /> Ask about an order
          </a>
        </Button>
      </div>
    </Section>
  );
}
