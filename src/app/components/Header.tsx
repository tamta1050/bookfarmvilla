import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = ["Farmhouses", "Villas", "Wedding Lawns", "Blogs", "Contact"];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg shadow-black/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer group">
            <img
  src="/logo.png"
  alt="Bookfarmvilla"
  className="h-12 w-auto"
/>
            <div className="flex flex-col leading-tight">
              <span
                className={`text-xl font-bold tracking-tight transition-colors ${
                  scrolled ? "text-[#0F172A]" : "text-white"
                }`}
              >
                Bookfarmvilla
              </span>
              <span
                className={`text-[10px] font-medium tracking-widest uppercase transition-colors ${
                  scrolled ? "text-[#2EAD45]" : "text-green-300"
                }`}
              >
                Farmhouses · Villas · Wedding Lawns
              </span>
            </div>
          </div>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className={`text-sm font-medium transition-colors hover:text-[#2EAD45] ${
                  scrolled ? "text-[#0F172A]" : "text-white/90"
                }`}
              >
                {link}
              </a>
            ))}
          </nav>

          {/* CTA buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              className={`text-sm font-semibold px-5 py-2.5 rounded-full border-2 transition-all ${
                scrolled
                  ? "border-[#2EAD45] text-[#2EAD45] hover:bg-[#2EAD45] hover:text-white"
                  : "border-white text-white hover:bg-white hover:text-[#2EAD45]"
              }`}
            >
              Become a Partner
            </button>
            <button className="text-sm font-semibold px-5 py-2.5 rounded-full bg-[#2EAD45] text-white hover:bg-[#1E8A32] transition-colors shadow-md shadow-green-500/25">
              Login / Sign Up
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              scrolled ? "text-[#0F172A]" : "text-white"
            }`}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-xl">
          <div className="px-6 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="text-sm font-medium text-[#0F172A] hover:text-[#2EAD45] py-1"
              >
                {link}
              </a>
            ))}
            <div className="flex flex-col gap-2 pt-2 border-t border-gray-100">
              <button className="text-sm font-semibold px-5 py-2.5 rounded-full border-2 border-[#2EAD45] text-[#2EAD45]">
                Become a Partner
              </button>
              <button className="text-sm font-semibold px-5 py-2.5 rounded-full bg-[#2EAD45] text-white">
                Login / Sign Up
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function BFVLogo({ scrolled }: { scrolled: boolean }) {
  return (
    <svg width="44" height="52" viewBox="0 0 44 52" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Location pin */}
      <path
        d="M22 1C12.06 1 4 9.06 4 19C4 32.5 22 51 22 51C22 51 40 32.5 40 19C40 9.06 31.94 1 22 1Z"
        fill="#2EAD45"
        stroke="#1E8A32"
        strokeWidth="1"
      />
      {/* Inner circle background */}
      <circle cx="22" cy="19" r="12" fill="white" fillOpacity="0.15" />
      {/* BF text */}
      <text
        x="22"
        y="24"
        textAnchor="middle"
        fill="white"
        fontSize="12"
        fontWeight="800"
        fontFamily="Poppins, sans-serif"
        letterSpacing="-0.5"
      >
        BF
      </text>
      {/* Small house at bottom of pin */}
      <path
        d="M19 36L22 33L25 36V40H23V38H21V40H19V36Z"
        fill="white"
        fillOpacity="0.7"
      />
    </svg>
  );
}
