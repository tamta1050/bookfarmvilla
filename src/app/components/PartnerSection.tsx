import { CheckCircle, ArrowRight } from "lucide-react";

const benefits = [
  "Zero Setup Cost",
  "More Visibility",
  "Dedicated Support",
  "Regular Bookings",
];

export function PartnerSection() {
  return (
    <section className="py-20 bg-[#F8FAFC]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div
          className="rounded-3xl p-10 md:p-16 relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #1E8A32 0%, #2EAD45 50%, #4CAF50 100%)",
          }}
        >
          {/* Decorative circles */}
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/10 rounded-full" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white/10 rounded-full" />
          <div className="absolute top-1/2 right-1/4 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2" />

          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="flex-1 text-center lg:text-left">
              <p className="text-green-200 text-sm font-semibold uppercase tracking-widest mb-3">
                Property Owners
              </p>
              <h2
                className="text-white font-bold leading-tight mb-6"
                style={{ fontSize: "clamp(28px, 3vw, 42px)" }}
              >
                List Your Property On
                <br />
                BookFarmVilla
              </h2>
              <p className="text-green-100 text-base md:text-lg mb-8 max-w-lg">
                Join 1,000+ property owners earning more with our platform. Start listing today and connect with thousands of verified guests.
              </p>

              <div className="grid grid-cols-2 gap-3 mb-8">
                {benefits.map((b) => (
                  <div key={b} className="flex items-center gap-2">
                    <CheckCircle size={18} className="text-green-200 shrink-0" />
                    <span className="text-white font-medium text-sm">{b}</span>
                  </div>
                ))}
              </div>

              <button className="inline-flex items-center gap-2 bg-white text-[#2EAD45] font-bold px-8 py-4 rounded-xl hover:bg-green-50 transition-colors shadow-xl shadow-green-900/20 text-base">
                Become a Partner
                <ArrowRight size={18} />
              </button>
            </div>

            {/* Stats panel */}
            <div className="shrink-0 grid grid-cols-2 gap-4">
              {[
                { value: "1,000+", label: "Listed Properties" },
                { value: "₹2Cr+", label: "Monthly Earnings" },
                { value: "50K+", label: "Happy Guests" },
                { value: "4.8★", label: "Partner Rating" },
              ].map(({ value, label }) => (
                <div
                  key={label}
                  className="bg-white/20 backdrop-blur-sm border border-white/20 rounded-2xl p-5 text-center"
                >
                  <p className="text-white text-2xl font-bold">{value}</p>
                  <p className="text-green-100 text-xs mt-1">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
