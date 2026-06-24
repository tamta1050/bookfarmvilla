import { PageLayout } from "../components/PageLayout";

const cookieTypes = [
  { type: "Essential Cookies", purpose: "Required for the platform to function. Cannot be disabled.", examples: "Login session, booking cart, CSRF protection", canDisable: false },
  { type: "Analytics Cookies", purpose: "Help us understand how users interact with our platform.", examples: "Google Analytics, page views, session duration", canDisable: true },
  { type: "Preference Cookies", purpose: "Remember your settings and personalise your experience.", examples: "Language, currency, search history", canDisable: true },
  { type: "Marketing Cookies", purpose: "Used to show you relevant ads and track campaign performance.", examples: "Facebook Pixel, Google Ads, retargeting", canDisable: true },
];

export function CookiePage() {
  return (
    <PageLayout title="Cookie Policy" subtitle="Last updated: 1 June 2024" breadcrumb="Cookie Policy" bg="bg-[#0F172A]">
      <div className="max-w-3xl">
        <p className="text-gray-600 leading-relaxed mb-10">
          This Cookie Policy explains how BookFarmVilla uses cookies and similar technologies when you visit our platform.
        </p>

        <div className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 mb-6">
          <h2 className="text-[#0F172A] text-lg font-semibold mb-3">What are Cookies?</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            Cookies are small text files stored on your device when you visit a website. They help websites remember your preferences, keep you logged in, and analyse how you use the site. Some cookies are essential for the site to work; others are optional and help us improve your experience.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 mb-6">
          <h2 className="text-[#0F172A] text-lg font-semibold mb-6">Types of Cookies We Use</h2>
          <div className="flex flex-col gap-5">
            {cookieTypes.map((c) => (
              <div key={c.type} className="border border-gray-100 rounded-xl p-5">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-[#0F172A]">{c.type}</h3>
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                    c.canDisable ? "bg-amber-50 text-amber-600" : "bg-[#DCFCE7] text-[#2EAD45]"
                  }`}>
                    {c.canDisable ? "Optional" : "Required"}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-2">{c.purpose}</p>
                <p className="text-gray-400 text-xs">Examples: {c.examples}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 mb-6">
          <h2 className="text-[#0F172A] text-lg font-semibold mb-3">Managing Your Cookie Preferences</h2>
          <p className="text-gray-600 text-sm leading-relaxed mb-4">
            You can control and manage cookies in several ways:
          </p>
          <ul className="flex flex-col gap-2 text-sm text-gray-600">
            <li>• <strong>Browser settings:</strong> Most browsers allow you to block or delete cookies</li>
            <li>• <strong>Our cookie banner:</strong> Update preferences any time via the cookie settings link in our footer</li>
            <li>• <strong>Opt-out tools:</strong> Use Google Analytics opt-out or similar tools for third-party cookies</li>
          </ul>
          <p className="text-gray-400 text-xs mt-4">Note: Disabling essential cookies may affect platform functionality.</p>
        </div>

        <div className="bg-[#DCFCE7] rounded-2xl p-6 border border-green-200">
          <p className="text-[#0F172A] font-semibold mb-1">Cookie questions?</p>
          <p className="text-gray-600 text-sm">Email us at <a href="mailto:privacy@bookfarmvilla.com" className="text-[#2EAD45] underline">privacy@bookfarmvilla.com</a></p>
        </div>
      </div>
    </PageLayout>
  );
}
