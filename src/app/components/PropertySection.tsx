import { ArrowRight } from "lucide-react";
import { PropertyCard, type Property } from "./PropertyCard";

const farmhouses: Property[] = [
  {
    id: 1,
    name: "PartyPatch Guitar Waves",
    location: "Karjat, Maharashtra",
    rating: 4.9,
    reviews: 128,
    guests: 30,
    bedrooms: 6,
    hasPool: true,
    price: 18000,
    image: "https://images.unsplash.com/photo-1694184888784-87f9ec509468?w=400&h=260&fit=crop&auto=format",
    badge: "Top Rated",
  },
  {
    id: 2,
    name: "Green View Farm",
    location: "Lonavala, Maharashtra",
    rating: 4.8,
    reviews: 94,
    guests: 20,
    bedrooms: 4,
    hasPool: true,
    price: 14500,
    image: "https://images.unsplash.com/photo-1766777020943-36ee19fb8cf6?w=400&h=260&fit=crop&auto=format",
  },
  {
    id: 3,
    name: "Whispering Palms",
    location: "Alibag, Maharashtra",
    rating: 4.7,
    reviews: 76,
    guests: 25,
    bedrooms: 5,
    hasPool: true,
    price: 22000,
    image: "https://images.unsplash.com/photo-1767622947473-3e119f12c534?w=400&h=260&fit=crop&auto=format",
    badge: "Trending",
  },
  {
    id: 4,
    name: "Hilltop Farmhouse",
    location: "Igatpuri, Maharashtra",
    rating: 4.6,
    reviews: 61,
    guests: 15,
    bedrooms: 3,
    hasPool: false,
    price: 11000,
    image: "https://images.unsplash.com/photo-1760648998657-bf3e8e8a380f?w=400&h=260&fit=crop&auto=format",
  },
];

const villas: Property[] = [
  {
    id: 5,
    name: "Veluk Elite Villa",
    location: "Goa, India",
    rating: 5.0,
    reviews: 203,
    guests: 10,
    bedrooms: 5,
    hasPool: true,
    price: 45000,
    image: "https://images.unsplash.com/photo-1596178067639-5c6e68aea6dc?w=400&h=260&fit=crop&auto=format",
    badge: "Luxury",
  },
  {
    id: 6,
    name: "Dream Paradise Villa",
    location: "Udaipur, Rajasthan",
    rating: 4.9,
    reviews: 157,
    guests: 8,
    bedrooms: 4,
    hasPool: true,
    price: 38000,
    image: "https://images.unsplash.com/photo-1509600110300-21b9d5fedeb7?w=400&h=260&fit=crop&auto=format",
  },
  {
    id: 7,
    name: "Skyline Villa",
    location: "Munnar, Kerala",
    rating: 4.8,
    reviews: 112,
    guests: 6,
    bedrooms: 3,
    hasPool: false,
    price: 28000,
    image: "https://images.unsplash.com/photo-1615722440048-da4ccf6de048?w=400&h=260&fit=crop&auto=format",
    badge: "New",
  },
  {
    id: 8,
    name: "Palm Paradise Villa",
    location: "Alleppey, Kerala",
    rating: 4.7,
    reviews: 89,
    guests: 12,
    bedrooms: 6,
    hasPool: true,
    price: 52000,
    image: "https://images.unsplash.com/photo-1543489822-c49534f3271f?w=400&h=260&fit=crop&auto=format",
  },
  {
    id: 9,
    name: "Riverfront Villa",
    location: "Rishikesh, Uttarakhand",
    rating: 4.9,
    reviews: 174,
    guests: 14,
    bedrooms: 7,
    hasPool: true,
    price: 62000,
    image: "https://images.unsplash.com/photo-1416331108676-a22ccb276e35?w=400&h=260&fit=crop&auto=format",
  },
];

const weddingLawns: Property[] = [
  {
    id: 10,
    name: "Royal Green Lawn",
    location: "Jaipur, Rajasthan",
    rating: 4.9,
    reviews: 321,
    guests: 500,
    bedrooms: 10,
    hasPool: false,
    price: 85000,
    image: "https://images.unsplash.com/photo-1762216444919-043cf813e4de?w=400&h=260&fit=crop&auto=format",
    badge: "Premium",
  },
  {
    id: 11,
    name: "The Grand Palace",
    location: "Udaipur, Rajasthan",
    rating: 5.0,
    reviews: 289,
    guests: 800,
    bedrooms: 20,
    hasPool: false,
    price: 150000,
    image: "https://images.unsplash.com/photo-1779633203712-bf43c894f275?w=400&h=260&fit=crop&auto=format",
  },
  {
    id: 12,
    name: "Maple Wedding Lawn",
    location: "Pune, Maharashtra",
    rating: 4.8,
    reviews: 198,
    guests: 300,
    bedrooms: 8,
    hasPool: true,
    price: 65000,
    image: "https://images.unsplash.com/photo-1770824906466-6254ca2cdc14?w=400&h=260&fit=crop&auto=format",
  },
  {
    id: 13,
    name: "Dreams Celebration",
    location: "Delhi NCR",
    rating: 4.7,
    reviews: 176,
    guests: 400,
    bedrooms: 12,
    hasPool: false,
    price: 95000,
    image: "https://images.unsplash.com/photo-1778245609282-b254efa0dd3d?w=400&h=260&fit=crop&auto=format",
    badge: "Popular",
  },
  {
    id: 14,
    name: "Golden Heritage Lawn",
    location: "Agra, UP",
    rating: 4.9,
    reviews: 243,
    guests: 600,
    bedrooms: 15,
    hasPool: false,
    price: 120000,
    image: "https://images.unsplash.com/photo-1776758542186-ff02c8043967?w=400&h=260&fit=crop&auto=format",
  },
];

interface PropertySectionProps {
  title: string;
  subtitle: string;
  properties: Property[];
  viewAllLabel: string;
  bg?: string;
}

function PropertyGrid({ title, subtitle, properties, viewAllLabel, bg = "bg-white" }: PropertySectionProps) {
  return (
    <section className={`py-20 ${bg}`}>
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[#2EAD45] text-sm font-semibold uppercase tracking-widest mb-2">
              {subtitle}
            </p>
            <h2
              className="text-[#0F172A] font-semibold leading-tight"
              style={{ fontSize: "clamp(24px, 3vw, 36px)" }}
            >
              {title}
            </h2>
          </div>
          <button className="hidden md:flex items-center gap-2 text-[#2EAD45] font-semibold text-sm hover:gap-3 transition-all">
            {viewAllLabel} <ArrowRight size={16} />
          </button>
        </div>

        {/* Scrollable row on mobile, grid on desktop */}
        <div className="flex gap-5 overflow-x-auto pb-4 md:grid md:grid-cols-2 lg:grid-cols-4 md:overflow-visible scrollbar-hide">
          {properties.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>

        <div className="flex md:hidden justify-center mt-6">
          <button className="flex items-center gap-2 text-[#2EAD45] font-semibold text-sm border border-[#2EAD45] px-5 py-2.5 rounded-full">
            {viewAllLabel} <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}

export function FarmhousesSection() {
  return (
    <PropertyGrid
      title="Popular Farmhouses"
      subtitle="Trending Near You"
      properties={farmhouses}
      viewAllLabel="View All Farmhouses"
      bg="bg-white"
    />
  );
}

export function VillasSection() {
  return (
    <PropertyGrid
      title="Luxury Villas"
      subtitle="Handpicked Collection"
      properties={villas}
      viewAllLabel="View All Villas"
      bg="bg-[#F8FAFC]"
    />
  );
}

export function WeddingLawnsSection() {
  return (
    <PropertyGrid
      title="Wedding Lawns"
      subtitle="Your Dream Venue Awaits"
      properties={weddingLawns}
      viewAllLabel="View All Wedding Lawns"
      bg="bg-white"
    />
  );
}
