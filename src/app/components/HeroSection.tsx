import { useState } from "react";
import { MapPin, Calendar, Users, Search } from "lucide-react";

const HERO_IMG =
  "https://images.unsplash.com/photo-1767950470198-c9cd97f8ed87?w=1440&h=900&fit=crop&auto=format";

const stats = [
  { value: "500+", label: "Farmhouses" },
  { value: "200+", label: "Villas" },
  { value: "100+", label: "Wedding Lawns" },
];

export function HeroSection() {
  const [location, setLocation] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2 Guests");

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${HERO_IMG}')` }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 lg:px-12 pt-32 pb-20 flex flex-col items-center text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-medium px-4 py-2 rounded-full mb-8">
          <span className="w-2 h-2 rounded-full bg-[#2EAD45] animate-pulse" />
          Premium Farmhouse & Villa Booking Platform
        </div>

        {/* Heading */}
        <h1
          className="text-white font-bold leading-tight mb-6 max-w-4xl"
          style={{ fontSize: "clamp(36px, 5vw, 64px)" }}
        >
          Find The Perfect{" "}
          <span className="text-[#4CAF50]">Farmhouse, Villa</span>
          <br />& Wedding Venue
        </h1>

        {/* Subheading */}
        <p className="text-white/80 text-lg md:text-xl mb-12 max-w-2xl leading-relaxed">
          Book unforgettable experiences with BookFarmVilla — where luxury meets
          nature in perfect harmony.
        </p>

        {/* Stats */}
        <div className="flex gap-8 md:gap-16 mb-12">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-white">{s.value}</p>
              <p className="text-white/70 text-sm md:text-base mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Glassmorphism search bar */}
        <div className="w-full max-w-5xl bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-2 shadow-2xl">
          <div className="flex flex-col md:flex-row items-stretch gap-1">
            {/* Location */}
            <div className="flex-1 flex items-center gap-3 bg-white rounded-xl px-4 py-3 min-w-0">
              <MapPin size={20} className="text-[#2EAD45] shrink-0" />
              <div className="flex-1 text-left min-w-0">
                <p className="text-xs text-gray-400 font-medium mb-0.5">Location</p>
                <input
                  className="w-full text-sm font-medium text-gray-800 outline-none bg-transparent placeholder-gray-400"
                  placeholder="Delhi"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>
            </div>

            <div className="hidden md:block w-px bg-white/30 my-2" />

            {/* Check In */}
            <div className="flex-1 flex items-center gap-3 bg-white rounded-xl px-4 py-3">
              <Calendar size={20} className="text-[#2EAD45] shrink-0" />
              <div className="flex-1 text-left">
                <p className="text-xs text-gray-400 font-medium mb-0.5">Check In</p>
                <input
                  type="date"
                  className="w-full text-sm font-medium text-gray-800 outline-none bg-transparent"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                />
              </div>
            </div>

            <div className="hidden md:block w-px bg-white/30 my-2" />

            {/* Check Out */}
            <div className="flex-1 flex items-center gap-3 bg-white rounded-xl px-4 py-3">
              <Calendar size={20} className="text-[#2EAD45] shrink-0" />
              <div className="flex-1 text-left">
                <p className="text-xs text-gray-400 font-medium mb-0.5">Check Out</p>
                <input
                  type="date"
                  className="w-full text-sm font-medium text-gray-800 outline-none bg-transparent"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                />
              </div>
            </div>

            <div className="hidden md:block w-px bg-white/30 my-2" />

            {/* Guests */}
            <div className="flex-1 flex items-center gap-3 bg-white rounded-xl px-4 py-3">
              <Users size={20} className="text-[#2EAD45] shrink-0" />
              <div className="flex-1 text-left">
                <p className="text-xs text-gray-400 font-medium mb-0.5">Guests</p>
                <select
                  className="w-full text-sm font-medium text-gray-800 outline-none bg-transparent"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                >
                  {["1 Guest", "2 Guests", "4 Guests", "6 Guests", "8+ Guests"].map((g) => (
                    <option key={g}>{g}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Search Button */}
            <button className="flex items-center justify-center gap-2 bg-[#2EAD45] hover:bg-[#1E8A32] text-white font-semibold px-8 py-3 rounded-xl transition-colors shadow-lg shadow-green-500/30 shrink-0">
              <Search size={20} />
              <span>Search</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
