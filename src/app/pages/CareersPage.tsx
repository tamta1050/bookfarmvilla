import { PageLayout } from "../components/PageLayout";
import { MapPin, Clock, ArrowRight, Briefcase, Heart, Zap, Coffee } from "lucide-react";

const jobs = [
  { title: "Senior Frontend Engineer", dept: "Engineering", location: "Mumbai (Hybrid)", type: "Full-time", exp: "3-5 years" },
  { title: "Product Manager",          dept: "Product",     location: "Bangalore (Remote)", type: "Full-time", exp: "4+ years" },
  { title: "Business Development Manager", dept: "Sales",   location: "Delhi",         type: "Full-time", exp: "2-4 years" },
  { title: "UI/UX Designer",           dept: "Design",      location: "Mumbai",        type: "Full-time", exp: "2-3 years" },
  { title: "Property Relations Executive", dept: "Operations", location: "Pune",       type: "Full-time", exp: "1-2 years" },
  { title: "Digital Marketing Specialist", dept: "Marketing", location: "Remote",      type: "Full-time", exp: "2-4 years" },
  { title: "Customer Support Lead",    dept: "Support",     location: "Mumbai",        type: "Full-time", exp: "2+ years" },
  { title: "Data Analyst",             dept: "Analytics",   location: "Bangalore",     type: "Full-time", exp: "2-3 years" },
];

const perks = [
  { icon: Heart,    title: "Health Insurance",     desc: "Comprehensive health coverage for you and your family." },
  { icon: Zap,      title: "Fast Growth",           desc: "Work in a fast-paced startup with real ownership and impact." },
  { icon: Coffee,   title: "Flexible Hours",        desc: "We care about results, not clock-in times." },
  { icon: Briefcase,title: "Remote Friendly",       desc: "Many roles allow remote or hybrid work arrangements." },
];

const deptColors: Record<string, string> = {
  Engineering: "bg-blue-50 text-blue-600",
  Product:     "bg-purple-50 text-purple-600",
  Sales:       "bg-orange-50 text-orange-600",
  Design:      "bg-pink-50 text-pink-600",
  Operations:  "bg-yellow-50 text-yellow-600",
  Marketing:   "bg-red-50 text-red-600",
  Support:     "bg-teal-50 text-teal-600",
  Analytics:   "bg-indigo-50 text-indigo-600",
};

export function CareersPage() {
  return (
    <PageLayout
      title="Careers at BookFarmVilla"
      subtitle="Join a passionate team building India's most loved property booking platform."
      breadcrumb="Careers"
      bg="bg-[#0F172A]"
    >
      {/* Why join */}
      <section className="mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[#2EAD45] text-sm font-semibold uppercase tracking-widest mb-3">Why BookFarmVilla?</p>
            <h2 className="text-[#0F172A] text-3xl font-bold mb-5">Build something that matters</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              At BookFarmVilla, we're not just building a booking platform — we're creating experiences that bring people together. Every line of code, every design decision, every conversation with a property owner matters.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We're a small, high-ownership team that moves fast, ships often, and genuinely cares about our guests, our partners, and each other.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {perks.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-2xl p-5 shadow-md border border-gray-100">
                <div className="w-10 h-10 bg-[#DCFCE7] rounded-xl flex items-center justify-center mb-3">
                  <Icon size={18} className="text-[#2EAD45]" />
                </div>
                <h4 className="font-semibold text-[#0F172A] text-sm mb-1">{title}</h4>
                <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-[#2EAD45] text-sm font-semibold uppercase tracking-widest mb-1">We're Hiring</p>
            <h2 className="text-[#0F172A] text-3xl font-bold">Open Positions</h2>
          </div>
          <span className="bg-[#DCFCE7] text-[#2EAD45] text-sm font-semibold px-4 py-2 rounded-full">
            {jobs.length} openings
          </span>
        </div>

        <div className="flex flex-col gap-4">
          {jobs.map((job) => (
            <div key={job.title}
              className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-lg hover:border-[#2EAD45]/30 transition-all group cursor-pointer flex items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <h3 className="font-semibold text-[#0F172A] text-lg group-hover:text-[#2EAD45] transition-colors">
                    {job.title}
                  </h3>
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${deptColors[job.dept] ?? "bg-gray-100 text-gray-600"}`}>
                    {job.dept}
                  </span>
                </div>
                <div className="flex items-center gap-5 text-sm text-gray-400">
                  <span className="flex items-center gap-1.5"><MapPin size={13} />{job.location}</span>
                  <span className="flex items-center gap-1.5"><Clock size={13} />{job.type}</span>
                  <span>{job.exp} experience</span>
                </div>
              </div>
              <button className="shrink-0 flex items-center gap-2 bg-[#2EAD45] hover:bg-[#1E8A32] text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors">
                Apply <ArrowRight size={14} />
              </button>
            </div>
          ))}
        </div>

        {/* No role */}
        <div className="mt-10 bg-[#F8FAFC] border border-gray-200 rounded-2xl p-8 text-center">
          <p className="text-gray-600 mb-2">Don't see a role that fits?</p>
          <p className="text-gray-400 text-sm mb-4">We're always looking for talented people. Send us your resume and we'll keep you in mind.</p>
          <button className="inline-flex items-center gap-2 border-2 border-[#2EAD45] text-[#2EAD45] font-semibold px-6 py-2.5 rounded-xl hover:bg-[#2EAD45] hover:text-white transition-colors">
            Send Open Application <ArrowRight size={14} />
          </button>
        </div>
      </section>
    </PageLayout>
  );
}
