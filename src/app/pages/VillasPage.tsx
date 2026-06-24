import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { PropertyCard, type Property } from "../components/PropertyCard";
import { Search, MapPin, SlidersHorizontal } from "lucide-react";
import { useState } from "react";

const allVillas: Property[] = [
  { id: 1, name: "Veluk Elite Villa", location: "Goa, India", rating: 5.0, reviews: 203, guests: 10, bedrooms: 5, hasPool: true, price: 45000, image: "https://images.unsplash.com/photo-1596178067639-5c6e68aea6dc?w=400&h=260&fit=crop&auto=format", badge: "Luxury" },
  { id: 2, name: "Dream Paradise Villa", location: "Udaipur, Rajasthan", rating: 4.9, reviews: 157, guests: 8, bedrooms: 4, hasPool: true, price: 38000, image: "https://images.unsplash.com/photo-1509600110300-21b9d5fedeb7?w=400&h=260&fit=crop&auto=format" },
  { id: 3, name: "Skyline Villa", location: "Munnar, Kerala", rating: 4.8, reviews: 112, guests: 6, bedrooms: 3, hasPool: false, price: 28000, image: "https://images.unsplash.com/photo-1615722440048-da4ccf6de048?w=400&h=260&fit=crop&auto=format", badge: "New" },
  { id: 4, name: "Palm Paradise Villa", location: "Alleppey, Kerala", rating: 4.7, reviews: 89, guests: 12, bedrooms: 6, hasPool: true, price: 52000, image: "https://images.unsplash.com/photo-1543489822-c49534f3271f?w=400&h=260&fit=crop&auto=format" },
  { id: 5, name: "Riverfront Villa", location: "Rishikesh, Uttarakhand", rating: 4.9, reviews: 174, guests: 14, bedrooms: 7, hasPool: true, price: 62000, image: "https://images.unsplash.com/photo-1416331108676-a22ccb276e35?w=400&h=260&fit=crop&auto=format" },
  { id: 6, name: "Coastal Breeze Villa", location: "Alibag, Maharashtra", rating: 4.8, reviews: 98, guests: 8, bedrooms: 4, hasPool: true, price: 34000, image: "https://images.unsplash.com/photo-1767950470198-c9cd97f8ed87?w=400&h=260&fit=crop&auto=format", badge: "Trending" },
  { id: 7, name: "Hillside Retreat", location: "Coorg, Karnataka", rating: 4.6, reviews: 73, guests: 6, bedrooms: 3, hasPool: false, price: 24000, image: "https://images.unsplash.com/photo-1694184888784-87f9ec509468?w=400&h=260&fit=crop&auto=format" },
  { id: 8, name: "Sunset Haven Villa", location: "Goa, India", rating: 4.9, reviews: 186, guests: 10, bedrooms: 5, hasPool: true, price: 48000, image: "https://images.unsplash.com/photo-1775923293081-598283c494bc?w=400&h=260&fit=crop&auto=format" },
];

const cities = ["All Cities", "Goa", "Udaipur", "Munnar", "Alleppey", "Rishikesh", "Alibag", "Coorg"];

export function VillasPage() {
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("All Cities");
  const [pool, setPool] = useState(false);

  const filtered = allVillas.filter((v) => {
    const matchSearch = v.name.toLowerCase().includes(search.toLowerCase()) || v.location.toLowerCase().includes(search.toLowerCase());
    const matchCity = city === "All Cities" || v.location.includes(city);
    const matchPool = !pool || v.hasPool;
    return matchSearch && matchCity && matchPool;
  });

  return (
    <div className="min-h-screen bg-[#F8FAFC]" style={{ fontFamily: "'Poppins', sans-serif" }}>
      <Header />

      <div className="bg-[#0F172A] pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} />
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#2EAD45]/10 rounded-full blur-3xl" />
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative">
          <p className="text-gray-400 text-sm mb-2">Home / Villas</p>
          <h1 className="text-white font-bold text-4xl md:text-5xl mb-3">Luxury Villas</h1>
          <p className="text-gray-300 text-lg">Handpicked {allVillas.length}+ luxury villas with private pools across India</p>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-10">
        <div className="bg-white rounded-2xl p-5 shadow-md border border-gray-100 mb-10 flex flex-col md:flex-row gap-4 items-center">
          <div className="flex-1 flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-2.5">
            <Search size={16} className="text-gray-400" />
            <input className="flex-1 text-sm outline-none" placeholder="Search villas..."
              value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-2.5">
            <MapPin size={16} className="text-gray-400" />
            <select className="text-sm outline-none bg-transparent" value={city} onChange={(e) => setCity(e.target.value)}>
              {cities.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={pool} onChange={(e) => setPool(e.target.checked)} className="w-4 h-4 accent-[#2EAD45]" />
            <span className="text-sm font-medium text-gray-600">With Pool</span>
          </label>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <SlidersHorizontal size={14} />
            <span>{filtered.length} results</span>
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((p) => <PropertyCard key={p.id} property={p} />)}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">No villas found. Try different filters.</p>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
