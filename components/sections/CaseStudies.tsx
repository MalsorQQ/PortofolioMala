"use client";

import { useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import type { CaseStudy } from "@/data/portfolio";

type CaseStudiesProps = {
  caseStudies: readonly CaseStudy[];
};

export function CaseStudies({ caseStudies }: CaseStudiesProps) {
  const [expandedIndex, setExpandedIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="section" id="case-studies">
      <div className="container">
        <Reveal>
          <SectionHeading
            description="Each case study is structured around the problem, the design and engineering process, and the measurable product impact."
            eyebrow="Case Studies"
            title="Recruiter-friendly breakdowns of the thinking behind the interface."
          />
        </Reveal>

        <div className="case-studies">
          {caseStudies.map((study, index) => {
            const expanded = expandedIndex === index;

            return (
              <Reveal delay={index * 0.08} key={study.title}>
                <GlassCard
                  accent={study.accent}
                  className={expanded ? "case-study case-study--expanded" : "case-study"}
                >
                  <div className="case-study__header">
                    <div>
                      <p className="case-study__eyebrow">
                        {study.role} · {study.timeline}
                      </p>
                      <h3>{study.title}</h3>
                    </div>
                    <button
                      aria-expanded={expanded}
                      className="case-study__toggle"
                      onClick={() => setExpandedIndex(expanded ? -1 : index)}
                      type="button"
                    >
                      {expanded ? "Collapse" : "Read More"}
                    </button>
                  </div>

                  <div className="case-study__grid">
                    <div className="case-study__block">
                      <span>Challenge</span>
                      <p>{study.challenge}</p>
                    </div>
                    <div className="case-study__block">
                      <span>Impact</span>
                      <div className="case-study__metrics">
                        {study.impact.map((item) => (
                          <div className="case-study__metric" key={item.label}>
                            <strong>{item.value}</strong>
                            <small>{item.label}</small>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {expanded ? (
                      <motion.div
                        animate={{ height: "auto", opacity: 1 }}
                        className="case-study__details"
                        exit={{ height: 0, opacity: 0 }}
                        initial={{
                          height: prefersReducedMotion ? "auto" : 0,
                          opacity: prefersReducedMotion ? 1 : 0
                        }}
                        transition={{ duration: 0.28, ease: "easeOut" }}
                      >
                        <div className="case-study__detail-grid">
                          <div className="case-study__detail-card">
                            <span>Process</span>
                            <p>{study.process}</p>
                          </div>
                          <div className="case-study__detail-card">
                            <span>Solution</span>
                            <p>{study.solution}</p>
                          </div>
                          <div className="case-study__detail-card case-study__detail-card--wide">
                            <span>Result</span>
                            <p>{study.result}</p>
                          </div>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>

                  <div className="case-study__footer">
                    <div className="case-study__tags">
                      {study.stack.map((item) => (
                        <Tag key={item}>{item}</Tag>
                      ))}
                    </div>
                    <div className="case-study__actions">
                      <Button href={study.demo}>View Demo</Button>
                      <Button href={study.readMore} variant="ghost">
                        Read More
                      </Button>
                    </div>
                  </div>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
