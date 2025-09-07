import { MappedShowcase } from "@/components/Mapping/MappedShowcase";


export const ShowcasePage = () => {

  return (
    <section className="min-h-screen w-full px-8 py-20 text-black flex justify-between items-center gap-6">
      <div className="max-w-5xl flex flex-col gap-6">
        <p className="uppercase text-gray-600 tracking-wide text-lg">
          Portfolio
        </p>
        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
          What I’ve Done <br /> So Far
        </h1>
        <p className="max-w-lg text-gray-700">
          Every great idea starts with a single thought. The challenge is shaping
          that thought into something that’s meaningful & appropriate for use.
        </p>
      </div>

    <MappedShowcase/>

    </section>
  );
};
