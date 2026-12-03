import { Suspense, lazy, useEffect, useState } from "react";
import { ArrowRight, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE } from "@/config";

// The 3D bee (three.js) is loaded separately, after the page has painted,
// so it never slows down the first visit.
const HeroBee = lazy(() => import("./HeroBee"));

export function Hero() {
  const [showBee, setShowBee] = useState(false);

  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (win.requestIdleCallback) {
      const id = win.requestIdleCallback(() => setShowBee(true));
      return () => win.cancelIdleCallback?.(id);
    }
    const id = window.setTimeout(() => setShowBee(true), 800);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <section id="top" className="hex-pattern relative overflow-hidden bg-honey-50">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-20">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-leaf-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-leaf-700">
            Fresh from the hive
          </p>
          <h1 className="text-4xl leading-[1.08] text-bark-800 sm:text-5xl lg:text-6xl">
            Pure honey. Real beekeeping. Real opportunity.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-bark-700">
            Makizi is a raw honey brand, a beekeeping organization and a place to learn.
            Buy honey you can trust, get help with your apiary, or start learning with us.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href="#shop">
                Shop honey <ArrowRight />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={SITE.academyUrl}>
                <GraduationCap /> Explore Academy
              </a>
            </Button>
          </div>
        </div>

        {/* Brand panel: golden yellow with the honey dipper photo and the 700g jar label,
            with the 3D bee flying over the top. */}
        <div className="relative mx-auto aspect-[5/6] w-full max-w-md overflow-hidden rounded-[2rem] bg-honey-400 shadow-xl">
          <img
            src="/brand/honey-dipper.webp"
            alt=""
            aria-hidden="true"
            className="absolute right-0 top-0 w-1/2"
            width={441}
            height={608}
          />
          <img
            src="/products/label-700g.webp"
            alt="Makizi Raw Honey 700g jar label"
            className="absolute bottom-[5%] left-[7%] h-[84%] w-auto drop-shadow-2xl"
            width={505}
            height={900}
          />
          {showBee && (
            <Suspense fallback={null}>
              <div className="pointer-events-none absolute inset-0 z-20">
                <HeroBee />
              </div>
            </Suspense>
          )}
        </div>
      </div>
    </section>
  );
}
