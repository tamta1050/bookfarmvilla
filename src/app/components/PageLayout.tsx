import { Header } from "./Header";
import { Footer } from "./Footer";
import type { ReactNode } from "react";

interface PageLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
  breadcrumb?: string;
  bg?: string;
}

export function PageLayout({ children, title, subtitle, breadcrumb, bg = "bg-[#2EAD45]" }: PageLayoutProps) {
  return (
    <div className="min-h-screen bg-[#F8FAFC]" style={{ fontFamily: "'Poppins', sans-serif" }}>
      <Header />

      {/* Page Hero */}
      <div className={`${bg} pt-32 pb-16 relative overflow-hidden`}>
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} />
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative">
          {breadcrumb && (
            <p className="text-white/60 text-sm mb-3">Home / {breadcrumb}</p>
          )}
          <h1 className="text-white font-bold text-4xl md:text-5xl mb-4">{title}</h1>
          {subtitle && <p className="text-white/80 text-lg max-w-2xl">{subtitle}</p>}
        </div>
      </div>

      <main className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16">
        {children}
      </main>

      <Footer />
    </div>
  );
}
