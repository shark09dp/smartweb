import { Hero } from "@/components/sections/Hero";
import { ProfileSelector } from "@/components/sections/ProfileSelector";
import { ModulesShowcase } from "@/components/sections/ModulesShowcase";
import { IntegrationFlow } from "@/components/sections/IntegrationFlow";
import { Comparison } from "@/components/sections/Comparison";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Trust } from "@/components/sections/Trust";
import { PlanSimulator } from "@/components/sections/PlanSimulator";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCta } from "@/components/sections/FinalCta";
import { JsonLd, organizationLd } from "@/lib/seo";

export default function Home() {
  return (
    <>
      <JsonLd data={organizationLd} />
      <Hero />
      <ProfileSelector />
      <ModulesShowcase />
      <IntegrationFlow />
      <Comparison />
      <HowItWorks />
      <Trust />
      <PlanSimulator />
      <FaqSection />
      <FinalCta />
    </>
  );
}
