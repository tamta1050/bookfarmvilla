import { PageLayout } from "../components/PageLayout";
import { Calendar, User, ArrowRight } from "lucide-react";

const blogs = [
  {
    id: 1,
    title: "Top 10 Farmhouses Near Mumbai for a Perfect Weekend Getaway",
    excerpt: "Escape the city hustle and discover the most beautiful farmhouses just a few hours drive from Mumbai. From lush green properties in Karjat to serene escapes in Alibag.",
    category: "Farmhouses",
    author: "Priya Sharma",
    date: "15 June 2024",
    readTime: "5 min read",
    img: "https://images.unsplash.com/photo-1694184888784-87f9ec509468?w=600&h=350&fit=crop&auto=format",
    featured: true,
  },
  {
    id: 2,
    title: "How to Plan the Perfect Destination Wedding in Rajasthan",
    excerpt: "Rajasthan offers some of the most breathtaking wedding venues in India. Here's your complete guide to planning a dream wedding in the land of kings.",
    category: "Wedding",
    author: "Ananya Kapoor",
    date: "10 June 2024",
    readTime: "8 min read",
    img: "https://images.unsplash.com/photo-1762216444919-043cf813e4de?w=600&h=350&fit=crop&auto=format",
    featured: true,
  },
  {
    id: 3,
    title: "Luxury Villas in Goa: A Complete Guide for 2024",
    excerpt: "Goa is synonymous with luxury and relaxation. Discover the finest private villas that offer everything from infinity pools to personal butler service.",
    category: "Villas",
    author: "Rohit Verma",
    date: "5 June 2024",
    readTime: "6 min read",
    img: "https://images.unsplash.com/photo-1596178067639-5c6e68aea6dc?w=600&h=350&fit=crop&auto=format",
  },
  {
    id: 4,
    title: "Corporate Retreats: Why Farmhouses Are the New Conference Rooms",
    excerpt: "More companies are choosing farmhouses over hotels for their team retreats. Here's why this trend is growing and how to pick the right property.",
    category: "Corporate",
    author: "Arjun Sharma",
    date: "1 June 2024",
    readTime: "4 min read",
    img: "https://images.unsplash.com/photo-1767622947473-3e119f12c534?w=600&h=350&fit=crop&auto=format",
  },
  {
    id: 5,
    title: "Monsoon Getaways: Best Farmhouses to Visit This Rainy Season",
    excerpt: "The monsoon transforms Indian countryside into a magical landscape. These farmhouses offer the best views and experiences during the rains.",
    category: "Farmhouses",
    author: "Priya Sharma",
    date: "28 May 2024",
    readTime: "5 min read",
    img: "https://images.unsplash.com/photo-1766777020943-36ee19fb8cf6?w=600&h=350&fit=crop&auto=format",
  },
  {
    id: 6,
    title: "Pool Party Planning: A Complete Checklist for Your Farmhouse Event",
    excerpt: "Throwing a pool party at a farmhouse? We've put together the ultimate checklist to make sure everything goes perfectly.",
    category: "Events",
    author: "Ananya Kapoor",
    date: "20 May 2024",
    readTime: "7 min read",
    img: "https://images.unsplash.com/photo-1509600110300-21b9d5fedeb7?w=600&h=350&fit=crop&auto=format",
  },
];

const categories = ["All", "Farmhouses", "Villas", "Wedding", "Corporate", "Events"];

export function BlogsPage() {
  const featured = blogs.filter((b) => b.featured);
  const rest = blogs.filter((b) => !b.featured);

  return (
    <PageLayout
      title="BookFarmVilla Blog"
      subtitle="Travel tips, venue guides, event planning advice, and stories from our community."
      breadcrumb="Blogs"
    >
      {/* Category filter */}
      <div className="flex gap-3 flex-wrap mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
              cat === "All"
                ? "bg-[#2EAD45] text-white"
                : "bg-white text-gray-600 border border-gray-200 hover:border-[#2EAD45] hover:text-[#2EAD45]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Featured posts */}
      <section className="mb-16">
        <h2 className="text-[#0F172A] text-2xl font-bold mb-8">Featured Articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featured.map((blog) => (
            <article key={blog.id} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all group cursor-pointer">
              <div className="relative overflow-hidden" style={{ height: "240px" }}>
                <img src={blog.img} alt={blog.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute top-4 left-4 bg-[#2EAD45] text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                  {blog.category}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-[#0F172A] text-xl font-semibold mb-3 line-clamp-2 group-hover:text-[#2EAD45] transition-colors">
                  {blog.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">{blog.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-xs text-gray-400">
                    <span className="flex items-center gap-1"><User size={12} />{blog.author}</span>
                    <span className="flex items-center gap-1"><Calendar size={12} />{blog.date}</span>
                  </div>
                  <span className="text-xs text-[#2EAD45] font-medium">{blog.readTime}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* All posts */}
      <section>
        <h2 className="text-[#0F172A] text-2xl font-bold mb-8">More Articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {rest.map((blog) => (
            <article key={blog.id} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all group cursor-pointer">
              <div className="relative overflow-hidden" style={{ height: "180px" }}>
                <img src={blog.img} alt={blog.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute top-3 left-3 bg-[#2EAD45] text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                  {blog.category}
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-[#0F172A] font-semibold mb-2 line-clamp-2 group-hover:text-[#2EAD45] transition-colors">
                  {blog.title}
                </h3>
                <p className="text-gray-500 text-sm line-clamp-2 mb-4">{blog.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span className="flex items-center gap-1"><Calendar size={11} />{blog.date}</span>
                  <span className="text-[#2EAD45] font-medium flex items-center gap-1">
                    Read more <ArrowRight size={12} />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <div className="mt-16 bg-[#0F172A] rounded-3xl p-10 text-center">
        <h3 className="text-white text-2xl font-bold mb-3">Subscribe to Our Newsletter</h3>
        <p className="text-gray-400 mb-6">Get travel tips, venue guides, and exclusive deals straight to your inbox.</p>
        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            className="flex-1 bg-white/10 border border-white/20 text-white placeholder-gray-400 rounded-xl px-4 py-3 outline-none focus:border-[#2EAD45]"
            placeholder="Enter your email"
          />
          <button className="bg-[#2EAD45] hover:bg-[#1E8A32] text-white font-semibold px-6 py-3 rounded-xl transition-colors">
            Subscribe
          </button>
        </div>
      </div>
    </PageLayout>
  );
}
