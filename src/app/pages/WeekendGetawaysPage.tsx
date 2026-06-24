import { PageLayout } from "../components/PageLayout";
import { PropertyCard, type Property } from "../components/PropertyCard";
import { Clock, MapPin, Star } from "lucide-react";

const getaways: Property[] = [
  { id: 1, name: "Green View Farm", location: "Lonavala, Maharashtra", rating: 4.8, reviews: 94, guests: 20, bedrooms: 4, hasPool: true, price: 14500, image: "https://images.unsplash.com/photo-1766777020943-36ee19fb8cf6?w=400&h=260&fit=crop&auto=format", badge: "2 hrs from Mumbai" },
  { id: 2, name: "Whispering Palms", location: "Alibag, Maharashtra", rating: 4.7, reviews: 76, guests: 25, bedrooms: 5, hasPool: true, price: 22000, image: "https://images.unsplash.com/photo-1767622947473-3e119f12c534?w=400&h=260&fit=crop&auto=format" },
  { id: 3, name: "Riverside Retreat", location: "Mulshi, Maharashtra", rating: 4.8, reviews: 89, guests: 18, bedrooms: 4, hasPool: true, price: 16000, image: "https://images.unsplash.com/photo-1416331108676-a22ccb276e35?w=400&h=260&fit=crop&auto=format" },
  { id: 4, name: "Skyline Villa", location: "Munnar, Kerala", rating: 4.8, reviews: 112, guests: 6, bedrooms: 3, hasPool: false, price: 28000, image: "https://images.unsplash.com/photo-1615722440048-da4ccf6de048?w=400&h=260&fit=crop&auto=format" },
];

const tips = [
  { icon: Clock,  tip: "Book 1-2 weeks in advance for weekend dates" },
  { icon: MapPin, tip: "Properties within 3 hours of your city are most popular" },
  { icon: Star,   tip: "Check weather forecasts before booking outdoor venues" },
];

export function WeekendGetawaysPage() {
  return (
    <PageLayout
      title="Weekend Getaways"
      subtitle="Escape the city, recharge your soul. Perfect properties for a 2-3 day escape."
      breadcrumb="Weekend Getaways"
    >
      {/* Tips */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
        {tips.map(({ icon: Icon, tip }) => (
          <div key={tip} className="bg-[#DCFCE7] rounded-2xl p-5 flex items-start gap-3">
            <Icon size={18} className="text-[#2EAD45] shrink-0 mt-0.5" />
            <p className="text-sm text-[#0F172A] font-medium">{tip}</p>
          </div>
        ))}
      </div>

      <h2 className="text-[#0F172A] text-2xl font-bold mb-8">Best Weekend Getaways</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {getaways.map((p) => <PropertyCard key={p.id} property={p} />)}
      </div>

      <div className="mt-16 bg-[#0F172A] rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-white text-2xl font-bold mb-2">Plan Your Perfect Weekend</h3>
          <p className="text-gray-400">Tell us your city and guest count — we'll find the best options for you.</p>
        </div>
        <button className="bg-[#2EAD45] hover:bg-[#1E8A32] text-white font-semibold px-8 py-4 rounded-xl transition-colors shrink-0">
          Get Personalised Picks
        </button>
      </div>
    </PageLayout>
  );
}
