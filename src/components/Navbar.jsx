import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (sectionId) => {
    setMenuOpen(false);
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: sectionId } });
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <nav className="bg-black text-white fixed w-full top-0 left-0 z-50 shadow-md opacity-90">
      <div className="w-full flex justify-between items-center py-4 px-0">
        <div 
          className="flex items-center cursor-pointer pl-6"
          onClick={() => handleNavClick("home")}
        >
          <img 
            src="/Logo.png"
            alt="Logo" 
            className="h-10 w-auto mr-2"
          />
          <span className="text-2xl font-bold text-red-500">FITNESS HUB</span>
        </div>

        {/* Hamburger Icon */}
        <button
          className="md:hidden pr-6 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6 pr-6">
          <li>
            <a href="#home" className="hover:text-red-500 hover:font-bold" onClick={e => { e.preventDefault(); handleNavClick("home"); }}>Home</a>
          </li>
          <li>
            <a href="#about" className="hover:text-red-500 hover:font-bold" onClick={e => { e.preventDefault(); handleNavClick("about"); }}>About</a>
          </li>
          <li>
            <a href="#programs" className="hover:text-red-500 hover:font-bold" onClick={e => { e.preventDefault(); handleNavClick("programs"); }}>Programs</a>
          </li>
          <li>
            <a href="#trainers" className="hover:text-red-500 hover:font-bold" onClick={e => { e.preventDefault(); handleNavClick("trainers"); }}>Trainers</a>
          </li>
          <li>
            <a href="#pricing" className="hover:text-red-500 hover:font-bold" onClick={e => { e.preventDefault(); handleNavClick("pricing"); }}>Pricing</a>
          </li>
          <li>
            <a href="#contact" className="hover:text-red-500 hover:font-bold" onClick={e => { e.preventDefault(); handleNavClick("contact"); }}>Contact</a>
          </li>
        </ul>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="md:hidden bg-black w-full px-8 pb-4 flex flex-col space-y-4">
          <li>
            <a href="#home" className="hover:text-red-500 hover:font-bold" onClick={e => { e.preventDefault(); handleNavClick("home"); }}>Home</a>
          </li>
          <li>
            <a href="#about" className="hover:text-red-500 hover:font-bold" onClick={e => { e.preventDefault(); handleNavClick("about"); }}>About</a>
          </li>
          <li>
            <a href="#programs" className="hover:text-red-500 hover:font-bold" onClick={e => { e.preventDefault(); handleNavClick("programs"); }}>Programs</a>
          </li>
          <li>
            <a href="#trainers" className="hover:text-red-500 hover:font-bold" onClick={e => { e.preventDefault(); handleNavClick("trainers"); }}>Trainers</a>
          </li>
          <li>
            <a href="#pricing" className="hover:text-red-500 hover:font-bold" onClick={e => { e.preventDefault(); handleNavClick("pricing"); }}>Pricing</a>
          </li>
          <li>
            <a href="#contact" className="hover:text-red-500 hover:font-bold" onClick={e => { e.preventDefault(); handleNavClick("contact"); }}>Contact</a>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
