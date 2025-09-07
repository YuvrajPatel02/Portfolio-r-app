import { ShowcaseData } from "@/constants/ShowcaseData";

export const MappedShowcase = () =>{
    return (
<div className="max-w-6xl mx-auto mt-20 grid grid-cols-2 md:grid-cols-3 gap-12">
        {ShowcaseData.map((stat) => (
          <div
            key={stat.label}
            className={`flex flex-col gap-2 ${stat.mt} transition-transform hover:scale-105`}
          >
            <p className="text-5xl md:text-6xl font-extrabold text-gray-900 drop-shadow-lg">
              {stat.number}
            </p>
            <p className="text-gray-700 text-sm">{stat.label}</p>
          </div>
        ))}
      </div>
      );
      };
