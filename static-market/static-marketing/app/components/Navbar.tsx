"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#8d785f] shadow-md border-b border-[#d7c8b6] sticky top-0 z-50 w-full">
      {/* 💥 Full width - no side padding */}
      <div className="w-full flex justify-between items-center py-4 px-0">
        {/* Logo - touches left edge */}
        <a
          href="/"
          className="text-3xl font-bold text-[#fbfaf7] tracking-wide whitespace-nowrap ml-0"
        >
          Kaleem & Sons
        </a>

        {/* Desktop Links - touch right edge */}
        <div className="hidden md:flex items-center gap-6 text-lg mr-0">
          <a href="/" className="text-white hover:text-[#3d2906] transition font-medium">
            Home
          </a>
          <a href="/about" className="text-white hover:text-[#3d2906] transition font-medium">
            About
          </a>
          <a href="/products" className="text-white hover:text-[#3d2906] transition font-medium">
            Products
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-[#fbfaf7] focus:outline-none"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-[#766240] border-t border-[#d7c8b6]">
          <div className="flex flex-col items-center gap-5 py-5">
            <a href="/" onClick={() => setIsOpen(false)} className="text-white hover:text-[#3d2906] font-medium">
              Home
            </a>
            <a href="/about" onClick={() => setIsOpen(false)} className="text-white hover:text-[#3d2906] font-medium">
              About
            </a>
            <a href="/products" onClick={() => setIsOpen(false)} className="text-white hover:text-[#3d2906] font-medium">
              Products
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
