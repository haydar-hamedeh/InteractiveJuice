import { FlavorTape } from "@/components/sections/FlavorTape";
import { MenuSection } from "@/components/sections/MenuSection";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { SourcesSection } from "@/components/sections/SourcesSection";
import { StorySection } from "@/components/sections/StorySection";
import FlavorShowcase from "@/components/showcase/FlavorShowcase";
import { Nav } from "@/components/site/Nav";
import { SiteProvider } from "@/components/site/SiteProvider";
import { Splash } from "@/components/site/Splash";

export default function Home() {
  return (
    <SiteProvider>
      <Splash />
      <Nav />
      <main className="w-full">
        <FlavorShowcase />
        <FlavorTape />
        <MenuSection />
        <SourcesSection />
        <StorySection />
      </main>
      <SiteFooter />
    </SiteProvider>
  );
}
