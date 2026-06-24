import { PageLayout } from "../components/PageLayout";
import { CheckCircle, XCircle, Clock } from "lucide-react";

const policies = [
  {
    label: "Full Refund",
    icon: CheckCircle,
    color: "text-green-600 bg-green-50",
    when: "Cancelled 7+ days before check-in",
    detail: "100% of the booking amount is refunded to your original payment method within 5-7 business days.",
  },
  {
    label: "Partial Refund",
    icon: Clock,
    color: "text-amber-600 bg-amber-50",
    when: "Cancelled 3-6 days before check-in",
    detail: "50% of the booking amount is refunded. The remaining 50% is retained as a late cancellation fee.",
  },
  {
    label: "No Refund",
    icon: XCircle,
    color: "text-red-600 bg-red-50",
    when: "Cancelled within 48 hours or no-show",
    detail: "The full booking amount is charged. No refund is issued for last-minute cancellations or no-shows.",
  },
];

const faqs = [
  { q: "How do I cancel a booking?", a: "Go to My Bookings in your account, select the booking, and click 'Cancel Booking'. The refund will be processed as per the applicable policy." },
  { q: "When will I receive my refund?", a: "Refunds are processed within 2-3 business days of cancellation and typically reflect in your account within 5-7 business days, depending on your bank." },
  { q: "What if the property cancels my booking?", a: "If a property owner cancels your confirmed booking, you will receive a 100% full refund, plus a courtesy credit for your next booking." },
  { q: "Can I modify my booking instead of cancelling?", a: "Yes. Date changes are subject to availability and may involve a price difference. Contact our support team to assist with modifications." },
  { q: "What if the property was misrepresented?", a: "If the property significantly differs from the listing, contact us within 24 hours of check-in. We will investigate and arrange a full refund or alternative accommodation if warranted." },
];

export function RefundPage() {
  return (
    <PageLayout title="Refund Policy" subtitle="Last updated: 1 June 2024" breadcrumb="Refund Policy" bg="bg-[#0F172A]">
      <div className="max-w-3xl">
        <p className="text-gray-600 leading-relaxed mb-10">
          We want you to book with confidence. Our refund policy is designed to be fair to both guests and property owners. Please read it carefully before booking.
        </p>

        {/* Cancellation tiers */}
        <div className="flex flex-col gap-5 mb-12">
          {policies.map(({ label, icon: Icon, color, when, detail }) => (
            <div key={label} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex gap-4">
              <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center shrink-0`}>
                <Icon size={22} />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="font-semibold text-[#0F172A]">{label}</h3>
                  <span className="text-xs text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full">{when}</span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{detail}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Special notes */}
        <div className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 mb-10">
          <h2 className="text-[#0F172A] text-lg font-semibold mb-4">Important Notes</h2>
          <ul className="flex flex-col gap-3 text-sm text-gray-600">
            <li className="flex gap-2"><span className="text-[#2EAD45] font-bold shrink-0">•</span>Some properties may have stricter cancellation policies — these are shown before booking.</li>
            <li className="flex gap-2"><span className="text-[#2EAD45] font-bold shrink-0">•</span>Platform service fees are non-refundable in all cases.</li>
            <li className="flex gap-2"><span className="text-[#2EAD45] font-bold shrink-0">•</span>Refunds are only issued to the original payment method used at booking.</li>
            <li className="flex gap-2"><span className="text-[#2EAD45] font-bold shrink-0">•</span>During peak seasons (Diwali, New Year, etc.), stricter policies may apply.</li>
            <li className="flex gap-2"><span className="text-[#2EAD45] font-bold shrink-0">•</span>Force majeure cancellations (natural disasters, pandemics) are reviewed case-by-case.</li>
          </ul>
        </div>

        {/* FAQs */}
        <div className="mb-10">
          <h2 className="text-[#0F172A] text-2xl font-bold mb-6">Frequently Asked Questions</h2>
          <div className="flex flex-col gap-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-semibold text-[#0F172A] mb-2">{faq.q}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#DCFCE7] rounded-2xl p-6 border border-green-200">
          <p className="text-[#0F172A] font-semibold mb-1">Need help with a refund?</p>
          <p className="text-gray-600 text-sm">Contact our support team at <a href="mailto:support@bookfarmvilla.com" className="text-[#2EAD45] underline">support@bookfarmvilla.com</a> or call <strong>+91 98765 43210</strong> (24x7)</p>
        </div>
      </div>
    </PageLayout>
  );
}
