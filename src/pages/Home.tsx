import { Landing } from "@/sections/Landing";
import { HowIThink } from "@/sections/HowIThink";
import { Experience } from "@/sections/Experience";
import { CaseStudies } from "@/sections/CaseStudies";
import { Articles } from "@/sections/Articles";
import { Notes } from "@/sections/Notes";
import { Exploring } from "@/sections/Exploring";
import { Achievements } from "@/sections/Achievements";
import { Contact } from "@/sections/Contact";
import { AmbientField } from "@/components/graphics/AmbientField";

interface HomeProps {
  onOpenPalette: () => void;
}

export function Home({ onOpenPalette }: HomeProps) {
  return (
    <>
      <AmbientField />
      <main className="relative z-10">
        <Landing onOpenPalette={onOpenPalette} />
        <HowIThink />
        <Experience />
        <CaseStudies />
        <Articles />
        <Notes />
        <Exploring />
        <Achievements />
        <Contact />
      </main>
    </>
  );
}
