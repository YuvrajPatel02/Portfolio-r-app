import { MappedIndexTable } from "@/components/Mapping/MappedIndexTable";
import Skygreen from "../assets/light-green.jpeg";
export const  IndexPage = () => {
  return (
    <>
    <section className="flex w-full h-full justify-between items-center gap-8">
      <div className="flex flex-col justify-between items-start p-4 gap-6">
        <h1 className="text-8xl font-bold ">Index</h1>
        <img
          src={Skygreen}
          alt="Color box"
          className="w-64 h-80 object-cover rounded-xl mt-15 shadow-[0_0_30px_rgba(255,255,255,0.7)]"
        />
      </div>
      <div className=" w-1/2">
        <MappedIndexTable />
      </div>
    </section>
    
    </>
  );
}
