import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Studio", href: "#studio" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-bold text-blue-700">Elementum</div>

        {/* Desktop Links */}
        <ul className="hidden md:flex flex-1 justify-center space-x-8 text-gray-800 font-semibold">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:text-blue-700 transition">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* More */}
        <div className="hidden md:flex items-center justify-center w-10 h-10 cursor-pointer group">
          <div className="flex flex-col gap-1">
            <span className="w-7 h-0.5 bg-gray-700 group-hover:bg-blue-700 transition"></span>
            <span className="w-7 h-0.5 bg-gray-700 group-hover:bg-blue-700 transition"></span>
          </div>
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden text-gray-800 text-2xl"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-white shadow px-6 overflow-hidden transition-all duration-300 ease-in-out
        ${open ? "max-h-96 py-4 opacity-100" : "max-h-0 py-0 opacity-0"}`}
      >
        <div className="space-y-4 text-gray-800 font-semibold">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block hover:text-blue-700 transition"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}

          <div className="block text-gray-600 hover:text-blue-700 transition">
            More
          </div>
        </div>
      </div>
    </nav>
  );
}