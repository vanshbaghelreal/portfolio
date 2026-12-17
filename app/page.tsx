import { Hero } from "@/components/sections/hero";
import { Manifesto } from "@/components/sections/manifesto";
import { SelectedWork } from "@/components/sections/selected-work";
import { Expertise } from "@/components/sections/expertise";
import { About } from "@/components/sections/about";
import { Journey } from "@/components/sections/journey";
import { LabPreview } from "@/components/sections/lab-preview";
import { Contact } from "@/components/sections/contact";

export default function HomePage() {
  return (
    <main id="main-content">
      <Hero />
      <Manifesto />
      <SelectedWork />
      <Expertise />
      <About />
      <Journey />
      <LabPreview />
      <Contact />
    </main>
  );
}
