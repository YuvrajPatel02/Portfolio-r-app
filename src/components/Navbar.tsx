import { Link } from "react-router-dom";
export const Navbar = () => {
  return (
    <div className="flex justify-between gap-4 z-50 top-0 sticky p-5">
      <div className="font-semibold">
        <Link to="/" className="hover:text-amber-500 transition">
          Portfolio
        </Link>
      </div>

      <span className="text-2xl font-bold tracking-wide">
        MJD
        <sup>®</sup>
      </span>
      <div className="flex gap-4 text-sm ">
        <Link to="/index" className="hover:text-amber-500 transition">
          Index
        </Link>
        <Link to="/experience" className="hover:text-amber-500 transition">
          Experience
        </Link>
        <Link to="/" className="hover:text-amber-500 transition">
          Home
        </Link>
      </div>
    </div>
  );
};
