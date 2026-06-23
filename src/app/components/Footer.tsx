import { Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail } from "lucide-react";

function BFVLogoSmall() {
  return (
    <div className="flex items-center gap-3">
      <svg width="36" height="44" viewBox="0 0 44 52" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M22 1C12.06 1 4 9.06 4 19C4 32.5 22 51 22 51C22 51 40 32.5 40 19C40 9.06 31.94 1 22 1Z"
          fill="#2EAD45"
        />
        <circle cx="22" cy="19" r="12" fill="white" fillOpacity="0.15" />
        <text x="22" y="24" textAnchor="middle" fill="white" fontSize="12" fontWeight="800" fontFamily="Poppins, sans-serif" letterSpacing="-0.5">BF</text>
        <path d="M19 36L22 33L25 36V40H23V38H21V40H19V36Z" fill="white" fillOpacity="0.7" />
      </svg>
      <div>
        <p className="text-white font-bold text-lg leading-tight">BookFarmVilla</p>
        <p className="text-green-400 text-[10px] font-medium tracking-widest uppercase">
          Farmhouses · Villas · Wedding Lawns
        </p>
      </div>
    </div>
  );
}

const links = {
  Explore: ["Farmhouses", "Villas", "Wedding Lawns", "Weekend Getaways", "Corporate Packages"],
  Company: ["About Us", "Blogs", "Careers", "Press", "Contact Us"],
  Legal: ["Privacy Policy", "Terms & Conditions", "Cookie Policy", "Refund Policy"],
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
      Bookfarmvilla
    </p>
    <p className="text-green-400 text-[10px] tracking-widest uppercase">
      Farmhouses · Villas · Wedding Lawns
    </p>
  </div>
</div>
            <p className="text-gray-400 text-sm leading-relaxed mt-5 mb-6 max-w-xs">
              India's premier farmhouse, villa, and wedding venue booking platform. Discover extraordinary stays and create unforgettable memories.
            </p>
            <div className="flex flex-col gap-2 text-sm text-gray-400 mb-6">
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-[#2EAD45] shrink-0" />
                <span>Dwarka, New Delhi, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-[#2EAD45] shrink-0" />
                <span>+91 87663 67427</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-[#2EAD45] shrink-0" />
                <span>bookfarmvilla@gmail.com</span>
              </div>
            </div>
            {/* Social icons */}
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-[#2EAD45] flex items-center justify-center transition-colors"
                >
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
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-[#4CAF50] text-sm transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* App download strip */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 py-6 border-t border-white/10 mb-6">
          <p className="text-gray-400 text-sm">Download the BookFarmVilla app</p>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/10 rounded-xl px-4 py-2.5 transition-colors">
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              <div className="text-left">
                <p className="text-[10px] text-gray-400">Download on the</p>
                <p className="text-sm font-semibold text-white">App Store</p>
              </div>
            </button>
            <button className="flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/10 rounded-xl px-4 py-2.5 transition-colors">
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                <path d="M3.18 23.76c.3.17.64.19.96.07l12.45-6.97-2.76-2.76L3.18 23.76zm16.65-10.24c.24-.2.38-.5.38-.83s-.14-.62-.38-.83l-2.3-1.29-3.09 3.09 3.09 3.09 2.3-1.23zm-16.65-9.28L13.83 10.9l-2.76-2.76L3.18 4.07c-.3-.12-.66-.1-.96.07-.3.17-.22.38-.22.7v18.32c0 .32-.08.53.22.7zM3.84.24c-.36.21-.6.62-.6 1.06v1.38l11.76 7.03L17.31 7.7 3.84.24z" />
              </svg>
              <div className="text-left">
                <p className="text-[10px] text-gray-400">Get it on</p>
                <p className="text-sm font-semibold text-white">Google Play</p>
              </div>
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-white/10">
          <p className="text-gray-500 text-xs">
            © 2024 BookFarmVilla. All rights reserved.
          </p>
          <div className="flex gap-5 text-xs text-gray-500">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms & Conditions</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
