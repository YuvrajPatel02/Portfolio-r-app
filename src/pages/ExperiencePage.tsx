import { MappedExperience } from "../components/Mapping/MappedExperience";
import {ShowcasePage} from "./ShowcasePage"

export const ExperiencePage = () => {
  return (
    <>
    <section className="min-h-screen w-full px-6 py-16 flex flex-col gap-14">   
      <div className="flex justify-between items-center w-full">
        <h1 className="text-6xl md:text-8xl font-bold">Experience</h1>
        <div className="text-right">
          <p className="text-6xl md:text-8xl font-bold">03</p>
          <p className="uppercase text-gray-800 tracking-wide">Years+</p>
        </div>
      </div>

      <div className="flex-grow">
        <MappedExperience />
      </div>
    </section>
    <ShowcasePage/>
    </>
  );
};
