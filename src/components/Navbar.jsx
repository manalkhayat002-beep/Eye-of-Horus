import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import { FiSearch } from "react-icons/fi";
import Logo from "./Logo";

const links = [
  { label: "Home", to: "/" },
  { label: "Tours", to: "/tours" },
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  return (
    <header className="bg-[#F9F6F0] sticky top-0 z-50">
      <nav className="max-w-[1300px] mx-auto px-5 md:px-8 h-[76px] flex items-center justify-between">
        
        {/* Logo - زي ما هو */}
       <Logo/>
      

        {/* Links - في اللاب بس */}
        <div className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-[15px] font-medium pb-1 border-b transition ${
                  isActive
                    ? "text-[#1A2E2A] border-[#1A2E2A]"
                    : "text-[#1A2E2A] border-transparent hover:border-[#1A2E2A]"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Right Side - في اللاب بس */}
        <div className="hidden lg:flex items-center gap-4">
          <button onClick={() => setShowSearch(!showSearch)} className="text-xl text-[#1A2E2A] hover:scale-110 transition">
            <FiSearch />
          </button>
          <Link to="/booking" className="bg-[#0F5A4D] hover:bg-[#0A3D34] text-white text-sm font-semibold px-5 py-2.5 rounded-md transition">
            Plan My Journey →
          </Link>
        </div>

        {/* Burger - في الموبايل والتابلت بس */}
        <button onClick={() => setOpen(!open)} className="lg:hidden text-[28px] text-[#1A2E2A]">
          {open ? <HiX /> : <HiOutlineMenuAlt3 />}
        </button>
      </nav>

      {/* Search Bar - بيفتح لما تدوسي على العدسة */}
      {showSearch && (
        <div className="hidden lg:block border-t border-[#E8E0D0] bg-white px-8 py-3">
          <input autoFocus placeholder="Search destinations, e.g. Luxor, Siwa, Nile..." className="w-full max-w-[1300px] mx-auto block outline-none text-sm placeholder:text-gray-400" />
        </div>
      )}

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-[#E8E0D0] px-6 py-5 flex flex-col gap-4 shadow-lg">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} onClick={() => setOpen(false)} className="text-[#1A2E2A] font-medium text-[16px]">
              {link.label}
            </NavLink>
          ))}
          <div className="flex gap-3 pt-2">
            <button className="flex-1 border border-[#0F5A4D] text-[#0F5A4D] py-3 rounded-md font-semibold flex items-center justify-center gap-2">
              <FiSearch /> Search
            </button>
            <Link to="/booking" onClick={() => setOpen(false)} className="flex-1 bg-[#0F5A4D] text-white text-center py-3 rounded-md font-semibold">
              Plan My Journey →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}