import type { ReactNode } from "react";
import { Reveal } from "@/lib/motion";

export default function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="border-t border-border/50 py-20 md:py-28">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow mb-3">{eyebrow}</p>
          <h2 className="mb-12 text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
