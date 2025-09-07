import { ExperienceData } from "@/constants/ExperienceData";

export const MappedExperience = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 h-full w-full items-stretch">
      {ExperienceData.map((exp) => (
        <div
          key={exp.id}
          className="flex flex-col justify-between space-y-4 h-full min-h-[300px] border-x-1 border-solid p-4"
        >
          <p className="text-sm text-gray-900">{exp.id}</p>

          <div className="h-1 bg-gradient-to-r from-red-500 via-purple-500 to-cyan-400" />

          <p className="font-semibold">{exp.company}</p>

          <p className="text-xs">({exp.duration})</p>
        </div>
      ))}
    </div>
  );
};
