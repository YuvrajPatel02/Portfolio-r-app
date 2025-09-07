import { MappedCapabilities } from "@/components/Mapping/MappedCapabilities";


export const Capabilities = () =>{
  return (
    <>
    <section className="flex w-full h-full items-center gap-8 min-h-screen">
      <div className="flex flex-col justify-between items-start p-8 pt-17 gap-6 w-auto">
        <h1 className="text-9xl font-bold">Capabilities</h1>
        <div className="w-full flex-1">
        <MappedCapabilities/>
      </div>
       </div>
      
    </section>  
    </>
  );
}
