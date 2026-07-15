"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { TeamMember } from "@/lib/content";
import { ImagePlaceholder } from "./ui/ImagePlaceholder";
import { SectionHeader } from "./ui/SectionHeader";
import { Reveal } from "./ui/Reveal";

/** Leadership grid on warm white; each card expands to full profile details. */
export function Leadership({
  kicker,
  title,
  intro,
  members,
}: {
  kicker: string;
  title: string;
  intro: string;
  members: TeamMember[];
}) {
  return (
    <section id="leadership" className="scroll-mt-20 bg-cream text-ink">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-36">
        <SectionHeader kicker={kicker} title={title} intro={intro} tone="light" />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {members.map((member, i) => (
            <Reveal key={member.id} delay={i * 0.08}>
              <MemberCard member={member} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function MemberCard({ member }: { member: TeamMember }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const detailsId = `member-details-${member.id}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border hairline-dark border bg-white shadow-[0_20px_60px_-45px_rgba(10,16,31,0.4)] transition-shadow duration-300 hover:shadow-[0_30px_80px_-40px_rgba(10,16,31,0.45)]">
      <ImagePlaceholder
        src={member.portrait || undefined}
        alt={`Portrait of ${member.name}`}
        label="Add portrait"
        tone="light"
        className="aspect-[4/3] w-full"
      />
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-xl font-semibold tracking-[-0.01em]">{member.name}</h3>
        <p className="mt-1 text-sm text-ink/55">{member.role}</p>
        <p className="mt-4 text-sm leading-relaxed text-ink/70">{member.bio}</p>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={detailsId}
              initial={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, height: "auto" }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="overflow-hidden"
            >
              {member.responsibilities ? (
                <div className="mt-4">
                  <p className="kicker text-ink/40">Responsibilities</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">{member.responsibilities}</p>
                </div>
              ) : null}
              {member.quote ? (
                <blockquote className="mt-4 border-l-2 border-stellar/50 pl-4 font-serif italic text-ink/75">
                  &ldquo;{member.quote}&rdquo;
                </blockquote>
              ) : null}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-auto flex items-center justify-between pt-6">
          {member.responsibilities || member.quote ? (
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls={detailsId}
              className="inline-flex h-11 items-center gap-1.5 text-sm font-medium text-navy transition-colors hover:text-stellar"
            >
              {open ? "Less" : "Full profile"}
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                aria-hidden
              />
            </button>
          ) : (
            <span />
          )}
          {member.social ? (
            <a
              href={member.social}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border hairline-dark border text-ink/60 transition-all hover:border-stellar hover:text-stellar"
              aria-label={`${member.name} — social profile`}
            >
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
