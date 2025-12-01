import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import logo from "../assets/Images/logo1.png";

const Navbar = () => {
  const [navBg, setNavBg] = useState("bg-transparent");
  const [textColor, setTextColor] = useState("text-white");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setNavBg("bg-white shadow-lg");
        setTextColor("text-gray-800");
      } else {
        setNavBg("bg-transparent");
        setTextColor("text-white");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
   <nav className={`fixed w-full top-0 left-0 z-50 transition-all duration-500 ${navBg}`}>
  <div className="max-w-7xl mx-auto flex justify-between items-center p-4">

    {/* Logo + Brand Name */}
    <div className="flex items-center gap-3">
      <img
        src={logo}
        className="w-20 h-20 object-cover rounded-full shadow-md bg-white"
        alt="Logo"
      />
      <h1 className="text-3xl font-extrabold tracking-wide bg-gradient-to-r from-indigo-600 to-gray-900 bg-clip-text text-transparent">
        RangGehra
      </h1>
    </div>

    {/* Desktop Menu */}
    <ul className="hidden md:flex space-x-15 font-bold text-xl">
      <li><a className={`hover:text-indigo-500 transition ${textColor}`} href="#home">Home</a></li>
      <li><a className={`hover:text-indigo-500 transition ${textColor}`} href="#about">About</a></li>
      <li><a className={`hover:text-indigo-500 transition ${textColor}`} href="#services">Services</a></li>
      <li><a className={`hover:text-indigo-500 transition ${textColor}`} href="#contact">Contact</a></li>
    </ul>

    {/* Mobile Menu Button */}
    <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
      {menuOpen ? <X className={`${textColor}`} size={28} /> : <Menu className={`${textColor}`} size={28} />}
    </button>
  </div>

  {/* Mobile Menu */}
  {menuOpen && (
    <div className="md:hidden bg-white shadow-lg p-4">
      <ul className="flex flex-col space-y-4 text-gray-800">
        <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
        <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
        <li><a href="#services" onClick={() => setMenuOpen(false)}>Services</a></li>
        <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
      </ul>
    </div>
  )}
</nav>

  );
};

export default Navbar;
