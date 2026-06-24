import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { PropertyCard, type Property } from "../components/PropertyCard";
import { SlidersHorizontal, Search, MapPin } from "lucide-react";
import { useState } from "react";

const allFarmhouses: Property[] = [
  { id: 1, name: "PartyPatch Guitar Waves", location: "Karjat, Maharashtra", rating: 4.9, reviews: 128, guests: 30, bedrooms: 6, hasPool: true, price: 18000, image: "https://images.unsplash.com/photo-1694184888784-87f9ec509468?w=400&h=260&fit=crop&auto=format", badge: "Top Rated" },
  { id: 2, name: "Green View Farm", location: "Lonavala, Maharashtra", rating: 4.8, reviews: 94, guests: 20, bedrooms: 4, hasPool: true, price: 14500, image: "https://images.unsplash.com/photo-1766777020943-36ee19fb8cf6?w=400&h=260&fit=crop&auto=format" },
  { id: 3, name: "Whispering Palms", location: "Alibag, Maharashtra", rating: 4.7, reviews: 76, guests: 25, bedrooms: 5, hasPool: true, price: 22000, image: "https://images.unsplash.com/photo-1767622947473-3e119f12c534?w=400&h=260&fit=crop&auto=format", badge: "Trending" },
  { id: 4, name: "Hilltop Farmhouse", location: "Igatpuri, Maharashtra", rating: 4.6, reviews: 61, guests: 15, bedrooms: 3, hasPool: false, price: 11000, image: "https://images.unsplash.com/photo-1760648998657-bf3e8e8a380f?w=400&h=260&fit=crop&auto=format" },
  { id: 5, name: "Riverside Retreat", location: "Mulshi, Maharashtra", rating: 4.8, reviews: 89, guests: 18, bedrooms: 4, hasPool: true, price: 16000, image: "https://images.unsplash.com/photo-1416331108676-a22ccb276e35?w=400&h=260&fit=crop&auto=format", badge: "New" },
  { id: 6, name: "Valley View Estate", location: "Mahabaleshwar, Maharashtra", rating: 4.9, reviews: 143, guests: 22, bedrooms: 5, hasPool: false, price: 19000, image: "https://images.unsplash.com/photo-1772126709994-6f9ef50b050a?w=400&h=260&fit=crop&auto=format" },
  { id: 7, name: "Golden Acres Farm", location: "Nashik, Maharashtra", rating: 4.7, reviews: 57, guests: 12, bedrooms: 3, hasPool: true, price: 13000, image: "https://images.unsplash.com/photo-1694184888784-87f9ec509468?w=400&h=260&fit=crop&auto=format" },
  { id: 8, name: "Sunshine Farmstead", location: "Pune, Maharashtra", rating: 4.5, reviews: 48, guests: 10, bedrooms: 2, hasPool: false, price: 9500, image: "https://images.unsplash.com/photo-1766777020943-36ee19fb8cf6?w=400&h=260&fit=crop&auto=format" },
];

const cities = ["All Cities", "Karjat", "Lonavala", "Alibag", "Igatpuri", "Nashik", "Pune"];

export function FarmhousesPage() {
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("All Cities");
  const [pool, setPool] = useState(false);

  const filtered = allFarmhouses.filter((f) => {
    const matchSearch = f.name.toLowerCase().includes(search.toLowerCase()) || f.location.toLowerCase().includes(search.toLowerCase());
    const matchCity = city === "All Cities" || f.location.includes(city);
    const matchPool = !pool || f.hasPool;
    return matchSearch && matchCity && matchPool;
  });

  return (
    <div className="min-h-screen bg-[#F8FAFC]" style={{ fontFamily: "'Poppins', sans-serif" }}>
      <Header />

      {/* Hero */}
      <div className="bg-[#2EAD45] pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} />
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative">
          <p className="text-green-200 text-sm mb-2">Home / Farmhouses</p>
          <h1 className="text-white font-bold text-4xl md:text-5xl mb-3">Farmhouses</h1>
          <p className="text-white/80 text-lg">Discover {allFarmhouses.length}+ verified farmhouses across India</p>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-10">
        {/* Filters */}
        <div className="bg-white rounded-2xl p-5 shadow-md border border-gray-100 mb-10 flex flex-col md:flex-row gap-4 items-center">
          <div className="flex-1 flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-2.5">
            <Search size={16} className="text-gray-400" />
            <input className="flex-1 text-sm outline-none" placeholder="Search farmhouses..."
              value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-2.5">
            <MapPin size={16} className="text-gray-400" />
            <select className="text-sm outline-none bg-transparent" value={city} onChange={(e) => setCity(e.target.value)}>
              {cities.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={pool} onChange={(e) => setPool(e.target.checked)}
              className="w-4 h-4 accent-[#2EAD45]" />
            <span className="text-sm font-medium text-gray-600">With Pool</span>
          </label>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <SlidersHorizontal size={14} />
            <span>{filtered.length} results</span>
          </div>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((p) => <PropertyCard key={p.id} property={p} />)}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">No farmhouses found. Try different filters.</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
