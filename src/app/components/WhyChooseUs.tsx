import { ShieldCheck, Tag, Zap, Lock, Headphones } from "lucide-react";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Verified Properties",
    desc: "Every property is personally visited and verified by our team for quality and authenticity.",
    color: "bg-green-50 text-[#2EAD45]",
  },
  {
    icon: Tag,
    title: "Best Price Guarantee",
    desc: "We guarantee the lowest prices. Find it cheaper elsewhere? We'll match it.",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: Zap,
    title: "Instant Booking",
    desc: "Book your dream property instantly with our streamlined 60-second checkout.",
    color: "bg-amber-50 text-amber-600",
  },
  {
    icon: Lock,
    title: "Secure Payments",
    desc: "Your payments are protected with bank-level 256-bit SSL encryption.",
    color: "bg-purple-50 text-purple-600",
  },
  {
    icon: Headphones,
    title: "24x7 Support",
    desc: "Our dedicated support team is available round the clock to assist you.",
    color: "bg-rose-50 text-rose-600",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-20 bg-[#0F172A] relative overflow-hidden">
      {/* Decorative bg pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#2EAD45]/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#4CAF50]/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <p className="text-[#4CAF50] text-sm font-semibold uppercase tracking-widest mb-3">
            Our Promise
          </p>
          <h2
            className="text-white font-semibold leading-tight"
            style={{ fontSize: "clamp(28px, 3vw, 36px)" }}
          >
            Why Choose BookFarmVilla?
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            We go beyond just listing properties — we curate experiences that leave lasting memories.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {reasons.map(({ icon: Icon, title, desc, color }) => (
            <div
              key={title}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all hover:-translate-y-1 group"
            >
              <div className={`w-12 h-12 rounded-xl ${color} bg-opacity-20 flex items-center justify-center mb-5`}>
                <Icon size={22} />
              </div>
              <h3 className="text-white font-semibold text-base mb-3">{title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
