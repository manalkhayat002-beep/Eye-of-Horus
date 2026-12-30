import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import Logo from "./Logo";

const links = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-cream sticky top-0 z-50 shadow-md shadow-black/5 border-b border-sand/30">
      <nav className="max-w-[1300px] mx-auto px-5 md:px-8 h-[76px] flex items-center justify-between">
        
      
       <Logo/>
      

        <div className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-[15px] font-medium pb-1 border-b transition ${
                  isActive
                    ? "text-emerald-dark border-emerald-dark"
                    : "text-emerald-dark border-transparent hover:border-emerald-dark"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden lg:flex items-center">
          <Link to="/booking" className="bg-emerald-brand hover:bg-sand text-white text-sm font-semibold px-5 py-2.5 rounded-md transition">
            Book Now →
          </Link>
        </div>

  
        <button onClick={() => setOpen(!open)} className="lg:hidden text-[28px] text-emerald-dark">
          {open ? <HiX /> : <HiOutlineMenuAlt3 />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-sand/20 px-6 py-5 flex flex-col gap-4 shadow-lg">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} onClick={() => setOpen(false)} className="text-emerald-dark font-medium text-[16px]">
              {link.label}
            </NavLink>
          ))}
          <div className="pt-2">
            <Link to="/booking" onClick={() => setOpen(false)} className="block bg-emerald-brand hover:bg-sand text-white text-center py-3 rounded-md font-semibold transition">
              Book Now →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}