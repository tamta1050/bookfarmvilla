import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { PropertyCard, type Property } from "../components/PropertyCard";
import { Search, MapPin, SlidersHorizontal } from "lucide-react";
import { useState } from "react";

const allVenues: Property[] = [
  { id: 1, name: "Royal Green Lawn", location: "Jaipur, Rajasthan", rating: 4.9, reviews: 321, guests: 500, bedrooms: 10, hasPool: false, price: 85000, image: "https://images.unsplash.com/photo-1762216444919-043cf813e4de?w=400&h=260&fit=crop&auto=format", badge: "Premium" },
  { id: 2, name: "The Grand Palace", location: "Udaipur, Rajasthan", rating: 5.0, reviews: 289, guests: 800, bedrooms: 20, hasPool: false, price: 150000, image: "https://images.unsplash.com/photo-1779633203712-bf43c894f275?w=400&h=260&fit=crop&auto=format" },
  { id: 3, name: "Maple Wedding Lawn", location: "Pune, Maharashtra", rating: 4.8, reviews: 198, guests: 300, bedrooms: 8, hasPool: true, price: 65000, image: "https://images.unsplash.com/photo-1770824906466-6254ca2cdc14?w=400&h=260&fit=crop&auto=format" },
  { id: 4, name: "Dreams Celebration", location: "Delhi NCR", rating: 4.7, reviews: 176, guests: 400, bedrooms: 12, hasPool: false, price: 95000, image: "https://images.unsplash.com/photo-1778245609282-b254efa0dd3d?w=400&h=260&fit=crop&auto=format", badge: "Popular" },
  { id: 5, name: "Golden Heritage Lawn", location: "Agra, UP", rating: 4.9, reviews: 243, guests: 600, bedrooms: 15, hasPool: false, price: 120000, image: "https://images.unsplash.com/photo-1776758542186-ff02c8043967?w=400&h=260&fit=crop&auto=format" },
  { id: 6, name: "Garden of Eden", location: "Chandigarh", rating: 4.8, reviews: 167, guests: 350, bedrooms: 10, hasPool: true, price: 75000, image: "https://images.unsplash.com/photo-1762216444919-043cf813e4de?w=400&h=260&fit=crop&auto=format", badge: "New" },
  { id: 7, name: "The Royal Orchid", location: "Mumbai, Maharashtra", rating: 4.9, reviews: 312, guests: 700, bedrooms: 18, hasPool: false, price: 180000, image: "https://images.unsplash.com/photo-1779633203712-bf43c894f275?w=400&h=260&fit=crop&auto=format" },
  { id: 8, name: "Emerald Banquet Lawns", location: "Bangalore, Karnataka", rating: 4.7, reviews: 134, guests: 250, bedrooms: 6, hasPool: false, price: 55000, image: "https://images.unsplash.com/photo-1770824906466-6254ca2cdc14?w=400&h=260&fit=crop&auto=format" },
];

const cities = ["All Cities", "Jaipur", "Udaipur", "Pune", "Delhi", "Agra", "Chandigarh", "Mumbai", "Bangalore"];
const eventTypes = ["All Events", "Wedding", "Engagement", "Reception", "Corporate"];

export function WeddingLawnsPage() {
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("All Cities");

  const filtered = allVenues.filter((v) => {
    const matchSearch = v.name.toLowerCase().includes(search.toLowerCase()) || v.location.toLowerCase().includes(search.toLowerCase());
    const matchCity = city === "All Cities" || v.location.includes(city);
    return matchSearch && matchCity;
  });

  return (
    <div className="min-h-screen bg-[#F8FAFC]" style={{ fontFamily: "'Poppins', sans-serif" }}>
      <Header />

      <div className="pt-32 pb-16 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #1E8A32, #4CAF50)" }}>
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} />
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative">
          <p className="text-green-200 text-sm mb-2">Home / Wedding Lawns</p>
          <h1 className="text-white font-bold text-4xl md:text-5xl mb-3">Wedding Lawns & Venues</h1>
          <p className="text-white/80 text-lg">Your dream venue awaits — {allVenues.length}+ verified wedding lawns across India</p>

          {/* Event type tags */}
          <div className="flex gap-3 flex-wrap mt-6">
            {eventTypes.map((t) => (
              <span key={t} className="bg-white/20 backdrop-blur-sm text-white text-sm font-medium px-4 py-1.5 rounded-full border border-white/30 cursor-pointer hover:bg-white/30 transition-colors">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-10">
        <div className="bg-white rounded-2xl p-5 shadow-md border border-gray-100 mb-10 flex flex-col md:flex-row gap-4 items-center">
          <div className="flex-1 flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-2.5">
            <Search size={16} className="text-gray-400" />
            <input className="flex-1 text-sm outline-none" placeholder="Search wedding venues..."
              value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-2.5">
            <MapPin size={16} className="text-gray-400" />
            <select className="text-sm outline-none bg-transparent" value={city} onChange={(e) => setCity(e.target.value)}>
              {cities.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <SlidersHorizontal size={14} />
            <span>{filtered.length} venues found</span>
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((p) => <PropertyCard key={p.id} property={p} />)}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">No venues found. Try different filters.</p>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
