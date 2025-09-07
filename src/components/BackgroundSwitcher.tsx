import { useEffect, useState } from "react";
import "../styles/secondPage.css";

const backgrounds = [
  "page-bg",
  "page-fade-green",
  "page-fade-green-alt",
  "page-portfolio",
];

export const BackgroundSwitcher = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < 600) setIndex(0);
      else if (scrollY < 1200) setIndex(1);
      else if (scrollY < 1800) setIndex(2);
      else setIndex(3);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {backgrounds.map((bg, i) => (
        <div
          key={i}
          className={`absolute inset-0 ${bg} transition-opacity duration-1000`}
          style={{ opacity: index === i ? 1 : 0 }}
        />
      ))}
    </>
  );
};
