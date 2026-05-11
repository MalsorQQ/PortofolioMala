import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { About } from "@/components/sections/About";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { Contact } from "@/components/sections/Contact";
import { CredibilityStrip } from "@/components/sections/CredibilityStrip";
import { GitHubPanel } from "@/components/sections/GitHubPanel";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { contributionLevels, portfolioData } from "@/data/portfolio";

export default function HomePage() {
  return (
    <>
      <Navbar name={portfolioData.profile.name} navItems={portfolioData.nav} />
      <main className="page-shell">
        <div className="page-shell__backdrop" />
        <Hero profile={portfolioData.profile} socials={portfolioData.socials} />
        <Projects projects={portfolioData.projects} />
        <CaseStudies caseStudies={portfolioData.caseStudies} />
        <About
          about={portfolioData.about}
          profile={portfolioData.profile}
          socials={portfolioData.socials}
        />
        <Skills groups={portfolioData.skills} />
        <GitHubPanel
          contributionLevels={contributionLevels}
          developerPanel={portfolioData.developerPanel}
        />
        <CredibilityStrip credibility={portfolioData.credibility} />
        <Contact
          contact={portfolioData.contact}
          profile={portfolioData.profile}
          socials={portfolioData.socials}
        />
      </main>
      <Footer
        name={portfolioData.profile.name}
        navItems={portfolioData.nav}
        socials={portfolioData.socials}
      />
    </>
  );
}
