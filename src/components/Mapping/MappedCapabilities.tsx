import { CapabilitiesData } from "@/constants/indexTableData";

export const MappedCapabilities = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-9">
      {CapabilitiesData.map((section) => (
        <div
          key={section.title}
          className="flex justify-between items-center border-b border-gray-700 py-6 px-4 hover:bg-gray-50 transition"
        >
          <span className="text-3xl font-semibold">{section.title}</span>
        </div>
      ))}
    </div>
  );
};
