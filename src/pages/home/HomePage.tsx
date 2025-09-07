import { MappedParagraph } from "@/components/Mapping/MappedQuotePara";
import AboutMe from "./AboutMe";
import { Capabilities } from "./Capabilities";
import Contact from "./Contact";

export const HomePage = () => {
  return (
    <div className="flex flex-col items-center justify-center p-6 gap-10">
      <p className="mt-4  text-center text-2xl font-medium">
        Every great idea starts with a single thought. <br />
        The challenge is shaping it into something.
      </p>

      <h1 className="sm:text-8xl md:text-[10rem] drop-shadow-[0_0_30px_rgba(0,0,0,0.4)] text-amber-50 font-bold text-center mt-16">
        Portfolio
      </h1>

      <MappedParagraph />

      <AboutMe />
      <Capabilities />
      <Contact />
    </div>
  );
};
