import { useState } from "react";
import { PageLayout } from "../components/PageLayout";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";

const contactInfo = [
  { icon: MapPin, label: "Address",        value: "4th Floor, Bandra Kurla Complex, Mumbai, Maharashtra 400051" },
  { icon: Phone,  label: "Phone",          value: "+91 98765 43210" },
  { icon: Mail,   label: "Email",          value: "hello@bookfarmvilla.com" },
  { icon: Clock,  label: "Support Hours",  value: "24x7 — We're always here for you" },
];

export function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <PageLayout
      title="Contact Us"
      subtitle="Have a question, feedback, or need help? We'd love to hear from you."
      breadcrumb="Contact"
    >
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

        {/* Contact info */}
        <div className="lg:col-span-2">
          <h2 className="text-[#0F172A] text-2xl font-bold mb-6">Get in Touch</h2>
          <div className="flex flex-col gap-5 mb-10">
            {contactInfo.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex gap-4">
                <div className="w-11 h-11 bg-[#DCFCE7] rounded-xl flex items-center justify-center shrink-0">
                  <Icon size={18} className="text-[#2EAD45]" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#0F172A]">{label}</p>
                  <p className="text-gray-500 text-sm mt-0.5">{value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Quick topics */}
          <div className="bg-[#F8FAFC] rounded-2xl p-6 border border-gray-100">
            <h3 className="font-semibold text-[#0F172A] mb-4">Quick Help Topics</h3>
            {[
              "Book a property",
              "Modify or cancel booking",
              "List my property",
              "Payment issues",
              "General enquiry",
            ].map((topic) => (
              <button key={topic}
                className="w-full text-left text-sm text-gray-600 hover:text-[#2EAD45] py-2.5 border-b border-gray-100 last:border-0 transition-colors">
                {topic} →
              </button>
            ))}
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-3">
          {sent ? (
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-12 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-[#DCFCE7] rounded-full flex items-center justify-center mb-5">
                <CheckCircle size={32} className="text-[#2EAD45]" />
              </div>
              <h3 className="text-[#0F172A] text-2xl font-bold mb-3">Message Sent!</h3>
              <p className="text-gray-500 mb-6">
                Thank you for reaching out. Our team will get back to you within 24 hours.
              </p>
              <button onClick={() => setSent(false)}
                className="bg-[#2EAD45] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[#1E8A32] transition-colors">
                Send Another Message
              </button>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-8">
              <h2 className="text-[#0F172A] text-2xl font-bold mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-[#0F172A] block mb-2">Full Name *</label>
                    <input required
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#2EAD45] focus:ring-2 focus:ring-[#2EAD45]/20 transition-all"
                      placeholder="Rohan Sharma"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-[#0F172A] block mb-2">Email Address *</label>
                    <input required type="email"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#2EAD45] focus:ring-2 focus:ring-[#2EAD45]/20 transition-all"
                      placeholder="rohan@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-[#0F172A] block mb-2">Phone Number</label>
                    <input
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#2EAD45] focus:ring-2 focus:ring-[#2EAD45]/20 transition-all"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-[#0F172A] block mb-2">Subject *</label>
                    <select required
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#2EAD45] focus:ring-2 focus:ring-[#2EAD45]/20 transition-all bg-white"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    >
                      <option value="">Select a topic</option>
                      <option>Booking Enquiry</option>
                      <option>List My Property</option>
                      <option>Payment Issue</option>
                      <option>Cancellation / Refund</option>
                      <option>General Feedback</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-[#0F172A] block mb-2">Message *</label>
                  <textarea required rows={5}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#2EAD45] focus:ring-2 focus:ring-[#2EAD45]/20 transition-all resize-none"
                    placeholder="Tell us how we can help..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>

                <button type="submit"
                  className="flex items-center justify-center gap-2 bg-[#2EAD45] hover:bg-[#1E8A32] text-white font-semibold py-3.5 rounded-xl transition-colors shadow-lg shadow-green-500/20">
                  <Send size={16} />
                  Send Message
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </PageLayout>
  );
}
