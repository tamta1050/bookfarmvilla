import { ArrowRight } from "lucide-react";

const categories = [
  {
    title: "Farmhouses",
    image: "https://images.unsplash.com/photo-1694184888784-87f9ec509468?w=600&h=420&fit=crop&auto=format",
    tags: ["Pool Parties", "Family Outings", "Corporate Events", "Weekend Getaways"],
    cta: "Explore Farmhouses",
    gradient: "from-green-900/80 to-green-700/40",
  },
  {
    title: "Villas",
    image: "https://images.unsplash.com/photo-1596178067639-5c6e68aea6dc?w=600&h=420&fit=crop&auto=format",
    tags: ["Private Pools", "Luxury Stays", "Couple Getaways", "Weekend Trips"],
    cta: "Explore Villas",
    gradient: "from-blue-900/80 to-blue-700/40",
  },
  {
    title: "Wedding Lawns",
    image: "https://images.unsplash.com/photo-1762216444919-043cf813e4de?w=600&h=420&fit=crop&auto=format",
    tags: ["Weddings", "Engagements", "Receptions", "Other Events"],
    cta: "Explore Wedding Lawns",
    gradient: "from-rose-900/80 to-rose-700/40",
  },
];

export function CategorySection() {
  return (
    <section className="py-20 bg-[#F8FAFC]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="text-center mb-14">
          <p className="text-[#2EAD45] text-sm font-semibold uppercase tracking-widest mb-3">
            Browse by Category
          </p>
          <h2 className="text-[#0F172A] font-semibold leading-tight" style={{ fontSize: "clamp(28px, 3vw, 36px)" }}>
            What are you looking for?
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            From lush green farmhouses to luxury villas and grand wedding venues — find the perfect space for every occasion.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="group relative rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1"
              style={{ minHeight: "420px" }}
            >
              {/* Background image */}
              <img
                src={cat.image}
                alt={cat.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t ${cat.gradient} via-black/30`} />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <h3 className="text-white text-3xl font-bold mb-4">{cat.title}</h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {cat.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium bg-white/20 backdrop-blur-sm text-white px-3 py-1.5 rounded-full border border-white/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <button className="flex items-center gap-2 bg-[#2EAD45] hover:bg-[#1E8A32] text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors w-fit shadow-lg">
                  {cat.cta}
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
