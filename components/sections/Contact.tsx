"use client";

import { useState } from "react";

import { Briefcase, FolderGit2, Mail, MapPin } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SocialLink } from "@/data/portfolio";

type ContactProps = {
  socials: readonly SocialLink[];
  contact: {
    projectTypes: readonly string[];
  };
  profile: {
    location: string;
    availability: string;
  };
};

type FormState = {
  name: string;
  email: string;
  projectType: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

function getSocialIcon(label: SocialLink["label"]) {
  switch (label) {
    case "GitHub":
      return FolderGit2;
    case "LinkedIn":
      return Briefcase;
    case "Email":
      return Mail;
    default:
      return Mail;
  }
}

const initialForm: FormState = {
  name: "",
  email: "",
  projectType: "",
  message: ""
};

function validate(form: FormState) {
  const errors: FormErrors = {};

  if (form.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!form.projectType) {
    errors.projectType = "Please choose a project type.";
  }

  if (form.message.trim().length < 18) {
    errors.message = "Please include a few project details.";
  }

  return errors;
}

export function Contact({ socials, contact, profile }: ContactProps) {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validate(form);

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      setStatus("idle");
      return;
    }

    setStatus("submitting");

    await new Promise((resolve) => {
      window.setTimeout(resolve, 1200);
    });

    setStatus("success");
    setForm(initialForm);
    setErrors({});
  }

  return (
    <section className="section" id="contact">
      <div className="container">
        <Reveal>
          <SectionHeading
            description="Use the form to start a conversation, or reach out directly through the links below. The experience is frontend-only in this first version, with production-ready states."
            eyebrow="Contact"
            title="Let&apos;s turn a product idea into an interface that feels ready to ship."
          />
        </Reveal>

        <div className="contact-grid">
          <Reveal>
            <GlassCard className="contact-card">
              <form className="contact-form" noValidate onSubmit={handleSubmit}>
                <div className="contact-form__grid">
                  <label className="field">
                    <span>Name</span>
                    <input
                      aria-invalid={Boolean(errors.name)}
                      name="name"
                      onChange={(event) => updateField("name", event.target.value)}
                      placeholder="Your name"
                      type="text"
                      value={form.name}
                    />
                    {errors.name ? <small>{errors.name}</small> : null}
                  </label>

                  <label className="field">
                    <span>Email</span>
                    <input
                      aria-invalid={Boolean(errors.email)}
                      name="email"
                      onChange={(event) => updateField("email", event.target.value)}
                      placeholder="you@example.com"
                      type="email"
                      value={form.email}
                    />
                    {errors.email ? <small>{errors.email}</small> : null}
                  </label>
                </div>

                <label className="field">
                  <span>Project Type</span>
                  <select
                    aria-invalid={Boolean(errors.projectType)}
                    name="projectType"
                    onChange={(event) => updateField("projectType", event.target.value)}
                    value={form.projectType}
                  >
                    <option value="">Select a project type</option>
                    {contact.projectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.projectType ? <small>{errors.projectType}</small> : null}
                </label>

                <label className="field">
                  <span>Message</span>
                  <textarea
                    aria-invalid={Boolean(errors.message)}
                    name="message"
                    onChange={(event) => updateField("message", event.target.value)}
                    placeholder="Tell me about the product, goals, and timeline."
                    rows={6}
                    value={form.message}
                  />
                  {errors.message ? <small>{errors.message}</small> : null}
                </label>

                <div className="contact-form__footer">
                  <Button disabled={status === "submitting"} size="lg" type="submit">
                    {status === "submitting" ? "Submitting..." : "Send Message"}
                  </Button>
                  <p aria-live="polite" className="contact-form__status">
                    {status === "success"
                      ? "Message UI sent successfully. Backend delivery can be connected next."
                      : "Frontend-only form flow with validation, loading, and success states."}
                  </p>
                </div>
              </form>
            </GlassCard>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="contact-sidebar">
              <GlassCard className="contact-sidebar__card">
                <h3>Direct Contact</h3>
                <div className="contact-sidebar__links">
                  {socials.map((social) => {
                    const Icon = getSocialIcon(social.label);

                    return (
                      <a key={social.label} href={social.href}>
                        <div className="contact-sidebar__icon">
                          <Icon size={16} />
                        </div>
                        <div>
                          <strong>{social.label}</strong>
                          <span>{social.value}</span>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </GlassCard>

              <GlassCard className="contact-sidebar__card">
                <h3>Availability</h3>
                <div className="contact-sidebar__meta">
                  <div>
                    <MapPin size={16} />
                    <span>{profile.location}</span>
                  </div>
                  <div>
                    <Mail size={16} />
                    <span>{profile.availability}</span>
                  </div>
                </div>
                <p>
                  Best fit for portfolio rebuilds, SaaS interfaces, dashboards, landing
                  pages, and design-system-driven frontend work.
                </p>
              </GlassCard>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
