import { getSiteContent, getUpdates } from "@/lib/data";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { Vision } from "@/components/Vision";
import { Founder } from "@/components/Founder";
import { Leadership } from "@/components/Leadership";
import { VideoSection } from "@/components/VideoSection";
import { CityExperience } from "@/components/CityExperience";
import { CityNetwork } from "@/components/CityNetwork";
import { StellarIntegration } from "@/components/StellarIntegration";
import { TokenSection } from "@/components/TokenSection";
import { Timeline } from "@/components/Timeline";
import { UpdatesSection } from "@/components/UpdatesSection";
import { InvestorForm } from "@/components/InvestorForm";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

// Always render fresh so edits made in /admin appear immediately.
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [content, updates] = await Promise.all([getSiteContent(), getUpdates()]);

  return (
    <>
      <Navbar siteName={content.general.siteName} />
      <main>
        <Hero content={content.hero} />
        <Stats kicker={content.stats.kicker} title={content.stats.title} items={content.stats.items} />
        <Vision content={content.vision} />
        <Founder content={content.founder} />
        <Leadership
          kicker={content.team.kicker}
          title={content.team.title}
          intro={content.team.intro}
          members={content.team.members}
        />
        <VideoSection video={content.video} />
        <CityExperience
          kicker={content.experience.kicker}
          title={content.experience.title}
          intro={content.experience.intro}
          items={content.experience.items}
        />
        <CityNetwork
          kicker={content.network.kicker}
          title={content.network.title}
          intro={content.network.intro}
        />
        <StellarIntegration content={content.stellar} />
        <TokenSection token={content.token} />
        <Timeline
          kicker={content.timeline.kicker}
          title={content.timeline.title}
          intro={content.timeline.intro}
          phases={content.timeline.phases}
        />
        <UpdatesSection
          kicker={content.updates.kicker}
          title={content.updates.title}
          intro={content.updates.intro}
          updates={updates}
        />
        <InvestorForm
          kicker={content.investor.kicker}
          title={content.investor.title}
          intro={content.investor.intro}
          note={content.investor.note}
        />
        <ContactSection
          kicker={content.contact.kicker}
          title={content.contact.title}
          intro={content.contact.intro}
          telegramUrl={content.general.telegramUrl}
        />
      </main>
      <Footer general={content.general} />
    </>
  );
}
