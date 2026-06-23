import { useState } from "react";
import { Heart, Star, MapPin, Users, BedDouble, Waves } from "lucide-react";

export interface Property {
  id: number;
  name: string;
  location: string;
  rating: number;
  reviews: number;
  guests: number;
  bedrooms: number;
  hasPool: boolean;
  price: number;
  image: string;
  badge?: string;
}

export function PropertyCard({ property }: { property: Property }) {
  const [wishlisted, setWishlisted] = useState(false);

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group hover:-translate-y-0.5 flex-shrink-0 w-[300px] md:w-auto">
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: "200px" }}>
        <img
          src={property.image}
          alt={property.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Wishlist button */}
        <button
          onClick={() => setWishlisted(!wishlisted)}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-md transition-transform hover:scale-110"
        >
          <Heart
            size={16}
            className={wishlisted ? "fill-red-500 text-red-500" : "text-gray-500"}
          />
        </button>
        {/* Badge */}
        {property.badge && (
          <div className="absolute top-3 left-3 bg-[#2EAD45] text-white text-xs font-semibold px-2.5 py-1 rounded-full">
            {property.badge}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-semibold text-[#0F172A] text-base leading-tight line-clamp-1">
            {property.name}
          </h3>
          <div className="flex items-center gap-1 shrink-0">
            <Star size={13} className="fill-amber-400 text-amber-400" />
            <span className="text-sm font-semibold text-[#0F172A]">{property.rating}</span>
            <span className="text-xs text-gray-400">({property.reviews})</span>
          </div>
        </div>

        <div className="flex items-center gap-1 text-gray-500 text-xs mb-3">
          <MapPin size={12} />
          <span>{property.location}</span>
        </div>

        {/* Amenities */}
        <div className="flex items-center gap-3 text-xs text-gray-600 mb-4">
          <span className="flex items-center gap-1">
            <Users size={13} className="text-[#2EAD45]" />
            {property.guests} Guests
          </span>
          <span className="flex items-center gap-1">
            <BedDouble size={13} className="text-[#2EAD45]" />
            {property.bedrooms} Beds
          </span>
          {property.hasPool && (
            <span className="flex items-center gap-1 text-blue-500">
              <Waves size={13} />
              Pool
            </span>
          )}
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div>
            <span className="text-lg font-bold text-[#0F172A]">₹{property.price.toLocaleString()}</span>
            <span className="text-xs text-gray-400 ml-1">/night</span>
          </div>
          <button className="text-xs font-semibold bg-[#DCFCE7] text-[#2EAD45] hover:bg-[#2EAD45] hover:text-white px-4 py-2 rounded-lg transition-colors">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}
