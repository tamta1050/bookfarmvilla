
import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

const links = {
  Explore: [
    { name: "Farmhouses", path: "/farmhouses" },
    { name: "Villas", path: "/villas" },
    { name: "Wedding Lawns", path: "/wedding-lawns" },
    { name: "Weekend Getaways", path: "/weekend-getaways" },
    { name: "Corporate Packages", path: "/corporate" },
  ],

  Company: [
    { name: "About Us", path: "/about" },
    { name: "Blogs", path: "/blogs" },
    { name: "Careers", path: "/careers" },
    { name: "Press", path: "/press" },
    { name: "Contact Us", path: "/contact" },
  ],

  Legal: [
    { name: "Privacy Policy", path: "/privacy-policy" },
    { name: "Terms & Conditions", path: "/terms" },
    { name: "Cookie Policy", path: "/cookie-policy" },
    { name: "Refund Policy", path: "/refund-policy" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="BookFarmVilla"
                className="h-12 w-auto"
              />

              <div>
                <p className="text-white font-bold text-lg">
                  BookFarmVilla
                </p>

                <p className="text-green-400 text-[10px] tracking-widest uppercase">
                  Farmhouses · Villas · Wedding Lawns
                </p>
              </div>
            </div>

            <p className="text-gray-400 text-sm leading-relaxed mt-5 mb-6 max-w-xs">
              India's premier farmhouse, villa and wedding venue booking
              platform. Discover extraordinary stays and create unforgettable
              memories.
            </p>

            <div className="flex flex-col gap-2 text-sm text-gray-400 mb-6">
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-[#2EAD45]" />
                <span>Dwarka, New Delhi, India</span>
              </div>

              <div className="flex items-center gap-2">
                <Phone size={14} className="text-[#2EAD45]" />
                <span>+91 87663 67427</span>
              </div>

              <div className="flex items-center gap-2">
                <Mail size={14} className="text-[#2EAD45]" />
                <span>bookfarmvilla@gmail.com</span>
              </div>
            </div>

            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-[#2EAD45] flex items-center justify-center transition-colors"
                >
                  <Icon
                    size={16}
                    className="text-gray-400 hover:text-white"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <h4 className="text-white font-semibold text-sm mb-5">
                {section}
              </h4>

              <ul className="flex flex-col gap-3">
                {items.map((item) => (
                  <li key={item.name}>
                    <Link
                      to={item.path}
                      className="text-gray-400 hover:text-[#4CAF50] text-sm transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* App Download */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 py-6 border-t border-white/10 mb-6">
          <p className="text-gray-400 text-sm">
            Download the BookFarmVilla app
          </p>

          <div className="flex gap-3">
            <button className="flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/10 rounded-xl px-4 py-2.5 transition-colors">
              <div className="text-left">
                <p className="text-[10px] text-gray-400">
                  Download on the
                </p>

                <p className="text-sm font-semibold text-white">
                  App Store
                </p>
              </div>
            </button>

            <button className="flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/10 rounded-xl px-4 py-2.5 transition-colors">
              <div className="text-left">
                <p className="text-[10px] text-gray-400">
                  Get it on
                </p>

                <p className="text-sm font-semibold text-white">
                  Google Play
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-white/10">
          <p className="text-gray-500 text-xs">
            © 2026 BookFarmVilla. All rights reserved.
          </p>

          <div className="flex gap-5 text-xs text-gray-500">
            <Link
              to="/privacy-policy"
              className="hover:text-gray-300 transition-colors"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              className="hover:text-gray-300 transition-colors"
            >
              Terms & Conditions
            </Link>

            <Link
              to="/cookie-policy"
              className="hover:text-gray-300 transition-colors"
            >
              Cookie Policy
            </Link>

            <Link
              to="/refund-policy"
              className="hover:text-gray-300 transition-colors"
            >
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}