import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  children,
  light = false,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  light?: boolean;
}) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <p
        className={`text-xs font-semibold uppercase tracking-widest ${
          light ? "text-honey-300" : "text-leaf-600"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-3 text-3xl sm:text-4xl ${light ? "text-honey-50" : "text-bark-800"}`}
      >
        {title}
      </h2>
      {children && (
        <p className={`mt-4 text-lg ${light ? "text-honey-100/80" : "text-bark-700"}`}>
          {children}
        </p>
      )}
    </div>
  );
}

export function Section({
  id,
  className = "",
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`scroll-mt-20 py-16 sm:py-20 ${className}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">{children}</div>
    </section>
  );
}
