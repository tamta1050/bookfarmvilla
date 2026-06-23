import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Rohan Mehta",
    location: "Mumbai",
    rating: 5,
    review:
      "BookFarmVilla made our corporate retreat unforgettable. The property was exactly as shown — clean, luxurious, and perfect for our team of 25. Booking was seamless and the support team was incredibly helpful!",
    avatar:
      "https://images.unsplash.com/photo-1598966739654-5e9a252d8c32?w=80&h=80&fit=crop&auto=format",
    event: "Corporate Retreat",
    property: "PartyPatch Guitar Waves",
  },
  {
    id: 2,
    name: "Priya Sharma",
    location: "Pune",
    rating: 5,
    review:
      "We hosted our daughter's wedding at The Grand Palace and it was truly magical. The staff was attentive, the venue was breathtaking, and BookFarmVilla's team handled every detail perfectly. 10/10 experience!",
    avatar:
      "https://images.unsplash.com/photo-1749700332031-cf99864959ea?w=80&h=80&fit=crop&auto=format",
    event: "Wedding Ceremony",
    property: "The Grand Palace",
  },
  {
    id: 3,
    name: "Ananya Kapoor",
    location: "Delhi",
    rating: 5,
    review:
      "Spent a weekend at Veluk Elite Villa with my partner — absolute paradise. The private pool, lush gardens, and stunning views were beyond our expectations. Already planning our next trip through BookFarmVilla!",
    avatar:
      "https://images.unsplash.com/photo-1778550579010-cb0d00cd94e6?w=80&h=80&fit=crop&auto=format",
    event: "Couple Getaway",
    property: "Veluk Elite Villa",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-[#F8FAFC]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="text-center mb-14">
          <p className="text-[#2EAD45] text-sm font-semibold uppercase tracking-widest mb-3">
            Customer Reviews
          </p>
          <h2
            className="text-[#0F172A] font-semibold leading-tight"
            style={{ fontSize: "clamp(28px, 3vw, 36px)" }}
          >
            What Our Guests Say
          </h2>
          <p className="text-gray-500 mt-4">
            Real experiences from real guests who chose BookFarmVilla.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-2xl p-7 shadow-md hover:shadow-lg transition-shadow relative group"
            >
              {/* Quote icon */}
              <div className="absolute top-6 right-6 text-[#2EAD45]/10 group-hover:text-[#2EAD45]/20 transition-colors">
                <Quote size={48} />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Review */}
              <p className="text-gray-600 text-sm leading-relaxed mb-6 relative z-10">
                "{t.review}"
              </p>

              {/* Property tag */}
              <div className="inline-flex items-center gap-1.5 bg-[#DCFCE7] text-[#2EAD45] text-xs font-medium px-3 py-1 rounded-full mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2EAD45]" />
                {t.event} · {t.property}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-5 border-t border-gray-100">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-[#0F172A] text-sm">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.location}</p>
                </div>
                <div className="ml-auto">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="12" fill="#2EAD45" />
                    <path d="M8 12L11 15L16 9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
