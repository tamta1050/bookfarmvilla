import { PageLayout } from "../components/PageLayout";

const sections = [
  {
    title: "1. Information We Collect",
    content: `We collect information you provide directly to us, such as when you create an account, make a booking, or contact our support team. This includes:

• Name, email address, and phone number
• Payment information (processed securely via our payment partners)
• Profile photo and preferences
• Booking history and wishlist data
• Device information and usage data collected automatically`,
  },
  {
    title: "2. How We Use Your Information",
    content: `We use the information we collect to:

• Process and confirm your bookings
• Send booking confirmations, reminders, and updates
• Provide customer support and respond to inquiries
• Personalise your experience and recommend properties
• Send promotional communications (you can opt out at any time)
• Improve our platform, features, and services
• Comply with legal obligations`,
  },
  {
    title: "3. Information Sharing",
    content: `We do not sell your personal information. We may share your data with:

• Property owners — to confirm and manage your booking
• Payment processors — to complete transactions securely
• Service providers — who help us operate our platform
• Legal authorities — when required by law

All third-party partners are contractually obligated to protect your data.`,
  },
  {
    title: "4. Data Security",
    content: `We implement industry-standard security measures including:

• 256-bit SSL encryption for all data transmissions
• Secure, encrypted storage of sensitive data
• Regular security audits and penetration testing
• Strict access controls for our internal teams

Despite our best efforts, no security system is impenetrable. Please contact us immediately if you suspect any unauthorised access.`,
  },
  {
    title: "5. Cookies",
    content: `We use cookies and similar tracking technologies to enhance your experience. You can control cookie preferences through your browser settings. Please see our Cookie Policy for full details.`,
  },
  {
    title: "6. Your Rights",
    content: `You have the right to:

• Access the personal data we hold about you
• Correct inaccurate or incomplete data
• Request deletion of your account and data
• Opt out of marketing communications
• Data portability

To exercise these rights, email us at privacy@bookfarmvilla.com.`,
  },
  {
    title: "7. Changes to This Policy",
    content: `We may update this Privacy Policy from time to time. We will notify you of significant changes via email or a prominent notice on our platform. Your continued use of BookFarmVilla after changes constitutes acceptance of the updated policy.`,
  },
];

export function PrivacyPage() {
  return (
    <PageLayout title="Privacy Policy" subtitle="Last updated: 1 June 2024" breadcrumb="Privacy Policy" bg="bg-[#0F172A]">
      <div className="max-w-3xl">
        <p className="text-gray-600 leading-relaxed mb-10">
          At BookFarmVilla, your privacy is important to us. This policy explains how we collect, use, and protect your personal information when you use our platform.
        </p>
        <div className="flex flex-col gap-8">
          {sections.map((s) => (
            <div key={s.title} className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100">
              <h2 className="text-[#0F172A] text-lg font-semibold mb-4">{s.title}</h2>
              <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">{s.content}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 bg-[#DCFCE7] rounded-2xl p-6 border border-green-200">
          <p className="text-[#0F172A] font-semibold mb-1">Questions about your privacy?</p>
          <p className="text-gray-600 text-sm">Contact our Data Protection Officer at <a href="mailto:privacy@bookfarmvilla.com" className="text-[#2EAD45] underline">privacy@bookfarmvilla.com</a></p>
        </div>
      </div>
    </PageLayout>
  );
}
