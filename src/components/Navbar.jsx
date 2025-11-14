import { Menu } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [mobileMenuIsOpen, setMobileMenuIsOpen] = useState(false);

  return (
    <nav
      className="
        fixed top-0 w-full z-50 
        bg-white/20
        backdrop-blur-xl
        border-b border-white/30
        shadow-[0_50px_30px_rgb(255,182,193,0.40)]
        transition-all duration-700
      "
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-20">

          {/* LOGO */}
          <div className="flex items-center space-x-3 cursor-pointer">
            <img
              src="/logo.png"
              alt="Tina Nail Logo"
              className="w-8 h-8 sm:w-10 sm:h-10 drop-shadow-sm"
            />
            <span className="text-2xl font-semibold tracking-wide">
              <span className="text-rose-300">Tina</span>
              <span className="text-rose-500">Nail</span>
            </span>
          </div>

          {/* DESKTOP NAV */}
          <div className="hidden md:flex items-center space-x-10 text-rose-500 font-medium">
            <a href="#home" className="hover:text-rose-600 transition-colors">
              Home
            </a>
            <a href="#service" className="hover:text-rose-600 transition-colors">
              Service
            </a>
            <a href="#contact" className="hover:text-rose-600 transition-colors">
              Contact
            </a>
          </div>

          {/* MOBILE BUTTON */}
          <button
            onClick={() => setMobileMenuIsOpen(!mobileMenuIsOpen)}
            className="md:hidden p-3 text-rose-500 hover:text-rose-600 transition"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {mobileMenuIsOpen && (
        <div
          className="
            md:hidden 
            bg-white/30
            backdrop-blur-xl
            border-t border-white/20
            px-6 py-4 space-y-4
            shadow-[0_8px_30px_rgb(255,182,193,0.2)]
          "
        >
          <a
            href="#home"
            onClick={() => setMobileMenuIsOpen(false)}
            className="block text-rose-500 text-xl hover:text-rose-600"
          >
            Home
          </a>
          <a
            href="#service"
            onClick={() => setMobileMenuIsOpen(false)}
            className="block text-rose-500 text-xl hover:text-rose-600"
          >
            Service
          </a>
          <a
            href="#contact"
            onClick={() => setMobileMenuIsOpen(false)}
            className="block text-rose-500 text-xl hover:text-rose-600"
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
}
