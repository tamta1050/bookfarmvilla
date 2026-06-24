import { Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail } from "lucide-react";
import { Link } from "react-router";

const links = {
  Explore: [
    { label: "Farmhouses",         to: "/farmhouses" },
    { label: "Villas",             to: "/villas" },
    { label: "Wedding Lawns",      to: "/wedding-lawns" },
    { label: "Weekend Getaways",   to: "/weekend-getaways" },
    { label: "Corporate Packages", to: "/corporate" },
  ],
  Company: [
    { label: "About Us",  to: "/about" },
    { label: "Blogs",     to: "/blogs" },
    { label: "Careers",   to: "/careers" },
    { label: "Press",     to: "/press" },
    { label: "Contact Us",to: "/contact" },
  ],
  Legal: [
    { label: "Privacy Policy",     to: "/privacy-policy" },
    { label: "Terms & Conditions", to: "/terms" },
    { label: "Cookie Policy",      to: "/cookie-policy" },
    { label: "Refund Policy",      to: "/refund-policy" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-5">
              <svg width="36" height="44" viewBox="0 0 44 52" fill="none">
                <path d="M22 1C12.06 1 4 9.06 4 19C4 32.5 22 51 22 51C22 51 40 32.5 40 19C40 9.06 31.94 1 22 1Z" fill="#2EAD45" />
                <text x="22" y="24" textAnchor="middle" fill="white" fontSize="12" fontWeight="800" fontFamily="Poppins, sans-serif">BF</text>
              </svg>
              <div>
                <p className="text-white font-bold text-lg leading-tight">BookFarmVilla</p>
                <p className="text-green-400 text-[10px] font-medium tracking-widest uppercase">
                  Farmhouses · Villas · Wedding Lawns
                </p>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
              India's premier farmhouse, villa, and wedding venue booking platform. Discover extraordinary stays and create unforgettable memories.
            </p>
            <div className="flex flex-col gap-2 text-sm text-gray-400 mb-6">
              <div className="flex items-center gap-2"><MapPin size={14} className="text-[#2EAD45] shrink-0" /><span>Mumbai, Maharashtra, India</span></div>
              <div className="flex items-center gap-2"><Phone size={14} className="text-[#2EAD45] shrink-0" /><span>+91 98765 43210</span></div>
              <div className="flex items-center gap-2"><Mail size={14} className="text-[#2EAD45] shrink-0" /><span>hello@bookfarmvilla.com</span></div>
            </div>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-lg bg-white/5 hover:bg-[#2EAD45] flex items-center justify-center transition-colors">
                  <Icon size={16} className="text-gray-400 hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <h4 className="text-white font-semibold text-sm mb-5">{section}</h4>
              <ul className="flex flex-col gap-3">
                {items.map(({ label, to }) => (
                  <li key={to}>
                    <Link to={to} className="text-gray-400 hover:text-[#4CAF50] text-sm transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-white/10">
          <p className="text-gray-500 text-xs">© 2024 BookFarmVilla. All rights reserved.</p>
          <div className="flex gap-5 text-xs text-gray-500">
            <Link to="/privacy-policy" className="hover:text-gray-300 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-gray-300 transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
