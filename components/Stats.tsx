"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import type { StatItem } from "@/lib/content";
import { Reveal } from "./ui/Reveal";

/** Animated statistics band: numbers count up once when scrolled into view. */
export function Stats({ items, kicker, title }: { items: StatItem[]; kicker: string; title: string }) {
  return (
    <section aria-label="City statistics" className="relative border-y hairline bg-navy">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <p className="kicker text-stellar">{kicker}</p>
          <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-metal">{title}</h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border hairline bg-white/5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <Reveal key={i} delay={i * 0.08} className="bg-navy p-8 sm:p-10">
              <div className="text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-cream tabular">
                {item.value !== null ? (
                  <>
                    <CountUp target={item.value} />
                    {item.suffix}
                  </>
                ) : (
                  <span className="text-metal">{item.text}</span>
                )}
              </div>
              <p className="mt-3 text-sm font-medium text-silver">{item.label}</p>
              <p className="mt-1 text-xs text-mist">{item.note}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CountUp({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(reduce ? target : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const duration = 1800;
    const start = performance.now();
    let frame: number;
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 4);
      setValue(Math.round(target * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduce, target]);

  return <span ref={ref}>{value.toLocaleString("en-US")}</span>;
}
