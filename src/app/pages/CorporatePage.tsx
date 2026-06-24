import { PageLayout } from "../components/PageLayout";
import { PropertyCard, type Property } from "../components/PropertyCard";
import { Users, Wifi, Car, Coffee, Projector, PhoneCall, ArrowRight } from "lucide-react";

const corporateProperties: Property[] = [
  { id: 1, name: "PartyPatch Guitar Waves", location: "Karjat, Maharashtra", rating: 4.9, reviews: 128, guests: 30, bedrooms: 6, hasPool: true, price: 18000, image: "https://images.unsplash.com/photo-1694184888784-87f9ec509468?w=400&h=260&fit=crop&auto=format", badge: "Corp Favourite" },
  { id: 2, name: "Valley View Estate", location: "Mahabaleshwar, Maharashtra", rating: 4.9, reviews: 143, guests: 22, bedrooms: 5, hasPool: false, price: 19000, image: "https://images.unsplash.com/photo-1772126709994-6f9ef50b050a?w=400&h=260&fit=crop&auto=format" },
  { id: 3, name: "Riverfront Villa", location: "Rishikesh, Uttarakhand", rating: 4.9, reviews: 174, guests: 14, bedrooms: 7, hasPool: true, price: 62000, image: "https://images.unsplash.com/photo-1416331108676-a22ccb276e35?w=400&h=260&fit=crop&auto=format" },
  { id: 4, name: "Veluk Elite Villa", location: "Goa, India", rating: 5.0, reviews: 203, guests: 10, bedrooms: 5, hasPool: true, price: 45000, image: "https://images.unsplash.com/photo-1596178067639-5c6e68aea6dc?w=400&h=260&fit=crop&auto=format" },
];

const amenities = [
  { icon: Wifi,      label: "High-Speed WiFi" },
  { icon: Projector, label: "Projector / Screen" },
  { icon: Car,       label: "Ample Parking" },
  { icon: Coffee,    label: "Catering Available" },
  { icon: Users,     label: "Team Activities" },
  { icon: PhoneCall, label: "Dedicated Host" },
];

const packages = [
  { name: "Day Retreat", guests: "Up to 20", duration: "8 hrs", includes: ["Venue", "Lunch", "Tea/Coffee", "Activities"], price: "₹25,000" },
  { name: "Weekend Camp", guests: "Up to 30", duration: "2 Days / 1 Night", includes: ["Venue", "All Meals", "Stay", "Team Building", "Activities"], price: "₹85,000" },
  { name: "Full Retreat", guests: "Up to 50", duration: "3 Days / 2 Nights", includes: ["Premium Venue", "All Meals", "Stay", "Workshops", "Activities", "Photography"], price: "₹1,80,000" },
];

export function CorporatePage() {
  return (
    <PageLayout
      title="Corporate Packages"
      subtitle="Take your team out of the office and into an inspiring environment. Boost morale, foster collaboration, and celebrate wins."
      breadcrumb="Corporate Packages"
      bg="bg-[#0F172A]"
    >
      {/* Why corporate retreat */}
      <section className="mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[#2EAD45] text-sm font-semibold uppercase tracking-widest mb-3">Why Corporate Retreats?</p>
            <h2 className="text-[#0F172A] text-3xl font-bold mb-5">
              Offices inspire work. Nature inspires people.
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Studies show that teams that retreat together perform 25% better. A change of environment breaks routine, sparks creativity, and builds genuine connections that last long after the retreat ends.
            </p>
            <p className="text-gray-600 leading-relaxed">
              BookFarmVilla specialises in curating corporate retreat experiences — from intimate leadership offsites to large team celebrations — all at verified, premium venues.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { value: "500+", label: "Corporate Events Done" },
              { value: "98%",  label: "Client Satisfaction" },
              { value: "50+",  label: "Cities Covered" },
              { value: "24x7", label: "Dedicated Support" },
            ].map(({ value, label }) => (
              <div key={label} className="bg-white rounded-2xl p-5 shadow-md border border-gray-100 text-center">
                <p className="text-2xl font-bold text-[#2EAD45]">{value}</p>
                <p className="text-gray-500 text-sm mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="mb-16">
        <h2 className="text-[#0F172A] text-2xl font-bold mb-8">Corporate-Ready Amenities</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {amenities.map(({ icon: Icon, label }) => (
            <div key={label} className="bg-white rounded-2xl p-5 flex flex-col items-center text-center shadow-md border border-gray-100 gap-3">
              <div className="w-12 h-12 bg-[#DCFCE7] rounded-xl flex items-center justify-center">
                <Icon size={20} className="text-[#2EAD45]" />
              </div>
              <p className="text-sm font-medium text-[#0F172A]">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Packages */}
      <section className="mb-16">
        <h2 className="text-[#0F172A] text-2xl font-bold mb-8">Ready-Made Packages</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {packages.map((pkg, i) => (
            <div key={pkg.name}
              className={`rounded-2xl p-7 shadow-md relative overflow-hidden ${i === 1 ? "bg-[#0F172A] text-white" : "bg-white border border-gray-100"}`}>
              {i === 1 && <div className="absolute top-4 right-4 bg-[#2EAD45] text-white text-xs font-bold px-3 py-1 rounded-full">Most Popular</div>}
              <h3 className={`text-xl font-bold mb-1 ${i === 1 ? "text-white" : "text-[#0F172A]"}`}>{pkg.name}</h3>
              <p className={`text-sm mb-4 ${i === 1 ? "text-gray-400" : "text-gray-500"}`}>{pkg.guests} · {pkg.duration}</p>
              <p className={`text-3xl font-bold mb-5 ${i === 1 ? "text-[#4CAF50]" : "text-[#2EAD45]"}`}>{pkg.price}</p>
              <ul className="flex flex-col gap-2 mb-6">
                {pkg.includes.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2EAD45] shrink-0" />
                    <span className={i === 1 ? "text-gray-300" : "text-gray-600"}>{item}</span>
                  </li>
                ))}
              </ul>
              <button className={`w-full flex items-center justify-center gap-2 font-semibold py-3 rounded-xl transition-colors ${
                i === 1
                  ? "bg-[#2EAD45] text-white hover:bg-[#1E8A32]"
                  : "border-2 border-[#2EAD45] text-[#2EAD45] hover:bg-[#2EAD45] hover:text-white"
              }`}>
                Get Quote <ArrowRight size={14} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Properties */}
      <section className="mb-16">
        <h2 className="text-[#0F172A] text-2xl font-bold mb-8">Top Corporate Venues</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {corporateProperties.map((p) => <PropertyCard key={p.id} property={p} />)}
        </div>
      </section>

      {/* CTA */}
      <div className="bg-[#2EAD45] rounded-3xl p-10 text-center relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full" />
        <h3 className="text-white text-2xl font-bold mb-3 relative">Need a Custom Corporate Package?</h3>
        <p className="text-green-100 mb-6 relative">Our corporate team will design a tailor-made experience for your organisation.</p>
        <button className="inline-flex items-center gap-2 bg-white text-[#2EAD45] font-bold px-8 py-4 rounded-xl hover:bg-green-50 transition-colors">
          <PhoneCall size={16} /> Talk to Our Corporate Team
        </button>
      </div>
    </PageLayout>
  );
}
