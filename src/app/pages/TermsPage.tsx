import { PageLayout } from "../components/PageLayout";

const sections = [
  {
    title: "1. Acceptance of Terms",
    content: `By accessing or using the BookFarmVilla platform (website, mobile app, or any associated services), you agree to be bound by these Terms & Conditions. If you do not agree, please do not use our services.`,
  },
  {
    title: "2. User Accounts",
    content: `To make a booking, you must create an account. You agree to:

• Provide accurate and complete registration information
• Maintain the security of your account password
• Notify us immediately of any unauthorised account access
• Accept responsibility for all activities under your account

You must be at least 18 years of age to create an account and make bookings.`,
  },
  {
    title: "3. Booking & Payments",
    content: `• All bookings are subject to availability and property owner confirmation
• Payment is required at the time of booking unless a "Pay at Property" option is available
• Prices displayed include applicable taxes unless otherwise stated
• BookFarmVilla charges a platform service fee on each booking
• We are not responsible for pricing errors by property owners`,
  },
  {
    title: "4. Cancellations & Refunds",
    content: `Cancellation policies vary by property. The applicable policy will be clearly shown before you confirm your booking. Generally:

• Free cancellation is available if cancelled within the specified period
• Late cancellations may incur a partial or full charge
• No-shows are charged 100% of the booking amount
• Refunds, where applicable, are processed within 5-7 business days

Please refer to our Refund Policy for complete details.`,
  },
  {
    title: "5. Property Owner Obligations",
    content: `Property owners who list on BookFarmVilla agree to:

• Provide accurate descriptions, photos, and pricing
• Honour confirmed bookings
• Maintain their property in the described condition
• Comply with all local laws and regulations
• Carry appropriate insurance for their property`,
  },
  {
    title: "6. Guest Conduct",
    content: `Guests agree to:

• Respect the property, its staff, and neighbouring residents
• Adhere to the property's house rules
• Not engage in illegal activities on the premises
• Report any damage caused during their stay
• Vacate the property by the agreed checkout time

Violation of these terms may result in account suspension and liability for damages.`,
  },
  {
    title: "7. Limitation of Liability",
    content: `BookFarmVilla acts as a marketplace connecting guests with property owners. We are not liable for:

• The accuracy of property listings
• Property condition, amenities, or safety
• Personal injury or property damage during a stay
• Disputes between guests and property owners

Our total liability to you shall not exceed the booking amount paid.`,
  },
  {
    title: "8. Governing Law",
    content: `These Terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in Mumbai, Maharashtra.`,
  },
];

export function TermsPage() {
  return (
    <PageLayout title="Terms & Conditions" subtitle="Last updated: 1 June 2024" breadcrumb="Terms & Conditions" bg="bg-[#0F172A]">
      <div className="max-w-3xl">
        <p className="text-gray-600 leading-relaxed mb-10">
          Please read these Terms & Conditions carefully before using BookFarmVilla. These terms govern your use of our platform as a guest or property owner.
        </p>
        <div className="flex flex-col gap-6">
          {sections.map((s) => (
            <div key={s.title} className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100">
              <h2 className="text-[#0F172A] text-lg font-semibold mb-4">{s.title}</h2>
              <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">{s.content}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 bg-[#DCFCE7] rounded-2xl p-6 border border-green-200">
          <p className="text-[#0F172A] font-semibold mb-1">Need help understanding our terms?</p>
          <p className="text-gray-600 text-sm">Contact us at <a href="mailto:legal@bookfarmvilla.com" className="text-[#2EAD45] underline">legal@bookfarmvilla.com</a></p>
        </div>
      </div>
    </PageLayout>
  );
}
