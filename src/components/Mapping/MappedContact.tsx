import { IconsData } from "../../constants/IconsData";

export const MappedContact = () => {
  return (
    <div className="flex gap-16">
      {IconsData.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.name}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-2 hover:scale-110 transition-transform"
          >
            <Icon className={`${item.color} w-20 h-20`} />
            <p className="text-gray-700 underline">{item.name}</p>
          </a>
        );
      })}
    </div>
  );
};
