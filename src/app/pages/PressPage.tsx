import { PageLayout } from "../components/PageLayout";
import { Download, ExternalLink } from "lucide-react";

const pressItems = [
  { outlet: "Economic Times", date: "June 2024", title: "BookFarmVilla raises ₹50 Cr Series B to expand across India", url: "#", logo: "ET" },
  { outlet: "YourStory",      date: "May 2024",  title: "How BookFarmVilla is disrupting the ₹5,000 Cr farmhouse rental market", url: "#", logo: "YS" },
  { outlet: "TechCrunch",     date: "April 2024",title: "India's BookFarmVilla hits 50,000 bookings milestone", url: "#", logo: "TC" },
  { outlet: "Business Today", date: "March 2024",title: "Top 10 travel startups to watch in 2024 — BookFarmVilla leads the list", url: "#", logo: "BT" },
  { outlet: "Mint",           date: "Feb 2024",  title: "Luxury farmhouse bookings surge 200% post-pandemic — BookFarmVilla benefits", url: "#", logo: "Mint" },
  { outlet: "Inc42",          date: "Jan 2024",  title: "BookFarmVilla crosses ₹100 Cr GMV, eyes international expansion", url: "#", logo: "Inc" },
];

const awards = [
  { title: "Best Travel Startup 2023", body: "TiE Mumbai", year: "2023" },
  { title: "Top 50 Startups India",    body: "Economic Times", year: "2023" },
  { title: "Consumer Startup of Year", body: "Inc42",          year: "2022" },
  { title: "Best UX Design Award",     body: "DesignIndia",    year: "2022" },
];

export function PressPage() {
  return (
    <PageLayout
      title="Press & Media"
      subtitle="BookFarmVilla in the news. Download our press kit or reach out to our media team."
      breadcrumb="Press"
      bg="bg-[#0F172A]"
    >
      {/* Contact for press */}
      <div className="bg-[#DCFCE7] border border-green-200 rounded-2xl p-6 mb-12 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <p className="font-semibold text-[#0F172A]">Media Enquiries</p>
          <p className="text-gray-600 text-sm mt-1">For press interviews, quotes, and media requests, contact our PR team.</p>
        </div>
        <div className="flex gap-3 shrink-0">
          <a href="mailto:press@bookfarmvilla.com"
            className="text-sm font-semibold bg-[#2EAD45] text-white px-5 py-2.5 rounded-xl hover:bg-[#1E8A32] transition-colors">
            press@bookfarmvilla.com
          </a>
          <button className="flex items-center gap-2 text-sm font-semibold border border-[#2EAD45] text-[#2EAD45] px-5 py-2.5 rounded-xl hover:bg-[#2EAD45] hover:text-white transition-colors">
            <Download size={14} /> Press Kit
          </button>
        </div>
      </div>

      {/* Coverage */}
      <section className="mb-16">
        <h2 className="text-[#0F172A] text-2xl font-bold mb-8">Media Coverage</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pressItems.map((item) => (
            <a key={item.title} href={item.url}
              className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-lg hover:border-[#2EAD45]/30 transition-all group flex gap-4">
              <div className="w-14 h-14 rounded-xl bg-[#0F172A] flex items-center justify-center shrink-0">
                <span className="text-white text-xs font-bold">{item.logo}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-semibold text-[#2EAD45]">{item.outlet}</span>
                  <span className="text-xs text-gray-400">{item.date}</span>
                </div>
                <p className="text-[#0F172A] font-medium text-sm leading-snug group-hover:text-[#2EAD45] transition-colors">
                  {item.title}
                </p>
              </div>
              <ExternalLink size={14} className="text-gray-300 group-hover:text-[#2EAD45] transition-colors shrink-0 mt-1" />
            </a>
          ))}
        </div>
      </section>

      {/* Awards */}
      <section className="mb-16">
        <h2 className="text-[#0F172A] text-2xl font-bold mb-8">Awards & Recognition</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {awards.map((award) => (
            <div key={award.title} className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 text-center">
              <div className="w-14 h-14 bg-[#DCFCE7] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🏆</span>
              </div>
              <p className="font-semibold text-[#0F172A] mb-1">{award.title}</p>
              <p className="text-sm text-[#2EAD45]">{award.body}</p>
              <p className="text-xs text-gray-400 mt-1">{award.year}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Brand assets */}
      <section>
        <h2 className="text-[#0F172A] text-2xl font-bold mb-8">Brand Assets</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {["Logo Pack (SVG + PNG)", "Brand Guidelines PDF", "Product Screenshots"].map((asset) => (
            <div key={asset} className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 flex items-center justify-between">
              <div>
                <p className="font-medium text-[#0F172A]">{asset}</p>
                <p className="text-xs text-gray-400 mt-1">Ready to download</p>
              </div>
              <button className="flex items-center gap-1.5 text-sm font-semibold text-[#2EAD45] hover:text-[#1E8A32] transition-colors">
                <Download size={14} /> Download
              </button>
            </div>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}
