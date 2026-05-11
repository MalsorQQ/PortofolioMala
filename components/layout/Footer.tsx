import { Briefcase, FolderGit2, Mail } from "lucide-react";

import type { NavItem, SocialLink } from "@/data/portfolio";

type FooterProps = {
  name: string;
  navItems: readonly NavItem[];
  socials: readonly SocialLink[];
};

function getIcon(label: SocialLink["label"]) {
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

export function Footer({ name, navItems, socials }: FooterProps) {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__brand-mark">MQ</span>
          <div>
            <strong>{name}</strong>
            <p>Built with deliberate UI, clean structure, and recruiter-ready storytelling.</p>
          </div>
        </div>

        <div className="footer__links">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>

        <div className="footer__socials">
          {socials.map((social) => {
            const Icon = getIcon(social.label);

            return (
              <a
                key={social.label}
                aria-label={social.label}
                href={social.href}
                rel={social.label !== "Email" ? "noreferrer" : undefined}
                target={social.label !== "Email" ? "_blank" : undefined}
              >
                <Icon size={16} />
              </a>
            );
          })}
        </div>
      </div>
      <div className="container footer__meta">
        <span>
          © {new Date().getFullYear()} {name}. All rights reserved.
        </span>
        <span>Available for selective frontend collaborations.</span>
      </div>
    </footer>
  );
}
