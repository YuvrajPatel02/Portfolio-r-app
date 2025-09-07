import { MappedContact } from "@/components/Mapping/MappedContact";

const Contact = () => {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen w-full p-8 gap-24 ">
      <div className="flex flex-col justify-between items-center gap-3">
        <p className="text-gray-700 font-medium text-4xl">Email Me</p>
        <h2 className="text-7xl font-bold ">uvbat314@gmail.com</h2>
      </div>

      <MappedContact />
    </section>
  );
};

export default Contact;
