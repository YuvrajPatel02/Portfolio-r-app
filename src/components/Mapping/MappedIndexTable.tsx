import { indexTableData } from "@/constants/indexTableData";
import { Link } from "react-router-dom";

export const MappedIndexTable = () => {
  return (
    <div className="flex flex-col flex-1">
      {indexTableData.map((section) => (
        <Link
          key={section.number}
          to={section.path}
          className="flex justify-between items-center border-b border-gray-700 py-6 hover:bg-gray-50 transition px-4"
        >
          <span className="text-3xl font-semibold">{section.title}</span>
          <span className="text-3xl font-medium">{section.number}</span>
        </Link>
      ))}
    </div>
  );
};
