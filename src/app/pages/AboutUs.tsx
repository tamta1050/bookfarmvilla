import { PageLayout } from "../components/PageLayout";
import { Users, Target, Heart, Award } from "lucide-react";

const team = [
  { name: "Arjun Sharma", role: "CEO & Co-Founder", img: "https://images.unsplash.com/photo-1598966739654-5e9a252d8c32?w=200&h=200&fit=crop&auto=format" },
  { name: "Priya Kapoor", role: "COO & Co-Founder", img: "https://images.unsplash.com/photo-1749700332031-cf99864959ea?w=200&h=200&fit=crop&auto=format" },
  { name: "Rohit Verma",  role: "CTO",              img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&auto=format" },
  { name: "Ananya Singh", role: "Head of Design",   img: "https://images.unsplash.com/photo-1778550579010-cb0d00cd94e6?w=200&h=200&fit=crop&auto=format" },
];

const values = [
  { icon: Heart,  title: "Guest First",     desc: "Every decision we make is centered around providing the best experience for our guests." },
  { icon: Award,  title: "Quality Always",  desc: "We maintain the highest standards by personally verifying every property on our platform." },
  { icon: Users,  title: "Community",       desc: "We believe in building lasting relationships with both guests and property owners." },
  { icon: Target, title: "Innovation",      desc: "We continuously improve our platform to make booking seamless and delightful." },
];

const milestones = [
  { year: "2019", event: "BookFarmVilla founded in Mumbai with 10 farmhouses" },
  { year: "2020", event: "Expanded to 5 cities, launched mobile app" },
  { year: "2021", event: "Crossed 10,000 bookings, added Villa category" },
  { year: "2022", event: "Launched Wedding Lawns, raised Series A funding" },
  { year: "2023", event: "500+ properties, 50,000+ happy guests across India" },
  { year: "2024", event: "Pan-India presence, international expansion planned" },
];

export function AboutPage() {
  return (
    <PageLayout
      title="About BookFarmVilla"
      subtitle="India's most trusted platform for booking premium farmhouses, villas, and wedding venues."
      breadcrumb="About Us"
      bg="bg-[#0F172A]"
    >
      {/* Mission */}
      <section className="mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[#2EAD45] text-sm font-semibold uppercase tracking-widest mb-3">Our Story</p>
            <h2 className="text-[#0F172A] text-3xl font-bold mb-6">
              We started with a simple mission — make luxury accessible.
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              BookFarmVilla was born in 2019 when our founders realized that booking a farmhouse or villa in India was unnecessarily complicated. Properties were scattered, quality was inconsistent, and the booking process was painful.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              We set out to build India's most trusted platform where guests can discover verified, premium properties and book them instantly — while property owners can list and manage their spaces with ease.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Today, we're proud to host 800+ verified properties across India, with thousands of happy guests creating memories every weekend.
            </p>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1596178067639-5c6e68aea6dc?w=600&h=450&fit=crop&auto=format"
              alt="About BookFarmVilla"
              className="rounded-2xl shadow-2xl w-full object-cover"
              style={{ height: "400px" }}
            />
            <div className="absolute -bottom-6 -left-6 bg-[#2EAD45] text-white rounded-2xl p-6 shadow-xl">
              <p className="text-3xl font-bold">50K+</p>
              <p className="text-sm text-green-100 mt-1">Happy Guests</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: "800+",   label: "Verified Properties" },
            { value: "50K+",   label: "Happy Guests" },
            { value: "25+",    label: "Cities Covered" },
            { value: "4.8★",   label: "Average Rating" },
          ].map(({ value, label }) => (
            <div key={label} className="bg-white rounded-2xl p-6 text-center shadow-md border border-gray-100">
              <p className="text-3xl font-bold text-[#2EAD45]">{value}</p>
              <p className="text-gray-500 text-sm mt-2">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="mb-20">
        <div className="text-center mb-12">
          <p className="text-[#2EAD45] text-sm font-semibold uppercase tracking-widest mb-3">What We Stand For</p>
          <h2 className="text-[#0F172A] text-3xl font-bold">Our Core Values</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-[#DCFCE7] rounded-xl flex items-center justify-center mb-4">
                <Icon size={22} className="text-[#2EAD45]" />
              </div>
              <h3 className="font-semibold text-[#0F172A] text-lg mb-2">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="mb-20">
        <div className="text-center mb-12">
          <p className="text-[#2EAD45] text-sm font-semibold uppercase tracking-widest mb-3">Our Journey</p>
          <h2 className="text-[#0F172A] text-3xl font-bold">Milestones</h2>
        </div>
        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-200 hidden md:block" />
          <div className="flex flex-col gap-8">
            {milestones.map((m, i) => (
              <div key={m.year} className={`flex items-center gap-6 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                <div className="flex-1 bg-white rounded-2xl p-6 shadow-md border border-gray-100">
                  <p className="text-[#2EAD45] font-bold text-lg mb-1">{m.year}</p>
                  <p className="text-gray-600">{m.event}</p>
                </div>
                <div className="w-4 h-4 rounded-full bg-[#2EAD45] shrink-0 z-10 ring-4 ring-green-100 hidden md:block" />
                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section>
        <div className="text-center mb-12">
          <p className="text-[#2EAD45] text-sm font-semibold uppercase tracking-widest mb-3">The People Behind It</p>
          <h2 className="text-[#0F172A] text-3xl font-bold">Meet Our Team</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {team.map((member) => (
            <div key={member.name} className="bg-white rounded-2xl p-6 text-center shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
              <img src={member.img} alt={member.name}
                className="w-20 h-20 rounded-full object-cover mx-auto mb-4 ring-4 ring-green-100" />
              <h3 className="font-semibold text-[#0F172A]">{member.name}</h3>
              <p className="text-[#2EAD45] text-sm mt-1">{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}
