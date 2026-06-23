import { ShieldCheck, Tag, Zap, Headphones } from "lucide-react";

const features = [
  { icon: ShieldCheck, label: "Verified Properties", desc: "100% authentic listings" },
  { icon: Tag, label: "Best Price Guarantee", desc: "Lowest prices, always" },
  { icon: Zap, label: "Instant Booking", desc: "Confirm in seconds" },
  { icon: Headphones, label: "24x7 Support", desc: "Always here for you" },
];

export function FeaturesBar() {
  return (
    <section className="bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(({ icon: Icon, label, desc }) => (
            <div
              key={label}
              className="flex items-center gap-4 p-4 rounded-xl hover:bg-[#F8FAFC] transition-colors group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#DCFCE7] flex items-center justify-center shrink-0 group-hover:bg-[#2EAD45] transition-colors">
                <Icon size={22} className="text-[#2EAD45] group-hover:text-white transition-colors" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0F172A]">{label}</p>
                <p className="text-xs text-gray-500 mt-0.5">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
