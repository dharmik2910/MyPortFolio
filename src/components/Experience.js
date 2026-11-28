import React from "react";
import { FiBriefcase } from "react-icons/fi";
import SectionHeading from "./SectionHeading";
import { trackSpotlight } from "../lib/scroll";
import { useContent } from "../lib/ContentContext";

const Experience = () => {
  const { profile, experience } = useContent();
  if (profile.showExperience === false || !experience.length) return null;

  return (
    <section id="experience" className="relative px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading index="03" label="Experience" title="Where I've" accent="worked" />

        <div className="relative">
          {/* Timeline spine */}
          <div
            aria-hidden="true"
            className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-ember via-cream/15 to-transparent md:left-1/2 md:-translate-x-px"
          />

          <div className="space-y-12 md:space-y-16">
            {experience.map((exp, i) => {
              const isRight = i % 2 !== 0;
              return (
                <div
                  key={i}
                  data-reveal="up"
                  style={{ "--d": `${i * 100}ms` }}
                  className={`relative grid gap-6 md:grid-cols-2 md:gap-16 ${isRight ? "md:direction-rtl" : ""}`}
                >
                  {/* Dot on timeline */}
                  <div
                    aria-hidden="true"
                    className="absolute left-6 top-8 z-10 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-ember bg-ink md:left-1/2"
                  >
                    <span className="pulse-dot absolute inset-0 rounded-full bg-ember" />
                  </div>

                  {/* Duration label — on the opposite side of the card */}
                  <div
                    className={`hidden items-start pt-7 md:flex ${isRight ? "direction-ltr justify-start md:order-2" : "justify-end"}`}
                  >
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-cream-mute">
                      {exp.duration}
                    </span>
                  </div>

                  {/* Card */}
                  <div
                    onPointerMove={trackSpotlight}
                    className={`spotlight ml-14 rounded-3xl border border-cream/10 bg-ink-800/60 p-6 transition-colors duration-500 hover:border-ember/30 md:ml-0 md:p-8 ${isRight ? "direction-ltr md:order-1" : ""}`}
                  >
                    <div className="mb-4 flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-ember/10 text-ember">
                        <FiBriefcase />
                      </span>
                      <div>
                        <h3 className="font-display text-xl font-bold uppercase tracking-tight text-cream md:text-2xl">
                          {exp.title}
                        </h3>
                        <p className="font-mono text-xs uppercase tracking-[0.16em] text-cream-dim">
                          {exp.company}
                        </p>
                      </div>
                    </div>
                    <span className="mb-4 inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-cream-mute md:hidden">
                      {exp.duration}
                    </span>
                    <ul className="space-y-2.5">
                      {exp.description?.map((desc, j) => (
                        <li key={j} className="flex gap-3 text-cream-dim md:text-base">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ember" />
                          {desc}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
