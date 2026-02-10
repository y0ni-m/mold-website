import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Mold Prevention & Remediation Blog | FloridaMoldPro',
  description: 'Expert advice on mold prevention, detection, remediation, and protecting your Florida home from mold damage.',
};

const CMS_API = process.env.CMS_API_URL || 'http://localhost:3011';

interface ArticleSummary {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  read_time: string;
  category: string;
  featured: number;
  featured_image: string;
}

async function getArticles(): Promise<ArticleSummary[]> {
  try {
    const res = await fetch(`${CMS_API}/api/articles`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export default async function BlogPage() {
  const posts = await getArticles();
  const featuredPost = posts.find(p => p.featured);
  const regularPosts = posts.filter(p => !p.featured);

  return (
    <div>
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-bold text-teal-600">FloridaMold</span>
              <span className="text-2xl font-light text-gray-600">Pro</span>
            </Link>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/services" className="text-gray-600 hover:text-teal-600 transition">Services</Link>
              <Link href="/locations" className="text-gray-600 hover:text-teal-600 transition">Locations</Link>
              <Link href="/blog" className="text-teal-600 font-medium">Blog</Link>
              <Link href="/#about" className="text-gray-600 hover:text-teal-600 transition">About</Link>
              <Link href="/#contact" className="text-gray-600 hover:text-teal-600 transition">Contact</Link>
              <a href="tel:9542310508" className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition">
                Call Now
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-br from-teal-700 to-teal-900 text-white pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Mold Prevention & Remediation Blog
          </h1>
          <p className="text-xl text-teal-100 max-w-2xl">
            Expert advice on mold detection, prevention, remediation, and protecting your Florida home.
          </p>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="py-12 bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link href={`/blog/${featuredPost.slug}`} className="block group">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                {featuredPost.featured_image ? (
                  <img
                    src={`${CMS_API}${featuredPost.featured_image}`}
                    alt={featuredPost.title}
                    className="rounded-2xl h-64 lg:h-80 w-full object-cover"
                  />
                ) : (
                  <div className="bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl h-64 lg:h-80 flex items-center justify-center">
                    <div className="text-white text-center p-8">
                      <svg className="w-16 h-16 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                      </svg>
                      <span className="text-sm font-medium opacity-75">Featured Article</span>
                    </div>
                  </div>
                )}
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-sm font-medium">
                      {featuredPost.category}
                    </span>
                    <span className="text-gray-500 text-sm">{featuredPost.date}</span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4 group-hover:text-teal-600 transition">
                    {featuredPost.title}
                  </h2>
                  <p className="text-gray-600 mb-4 text-lg">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center gap-4">
                    <span className="text-gray-500 text-sm">{featuredPost.read_time}</span>
                    <span className="text-teal-600 font-medium group-hover:underline">Read Article →</span>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* Blog Posts Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-8">Latest Articles</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group">
                <article className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition h-full flex flex-col">
                  {post.featured_image ? (
                    <img
                      src={`${CMS_API}${post.featured_image}`}
                      alt={post.title}
                      className="h-48 w-full object-cover"
                    />
                  ) : (
                    <div className="bg-gradient-to-br from-teal-600 to-teal-700 h-48 flex items-center justify-center">
                      <svg className="w-12 h-12 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                      </svg>
                    </div>
                  )}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="bg-teal-50 text-teal-700 px-2 py-1 rounded text-xs font-medium">
                        {post.category}
                      </span>
                      <span className="text-gray-400 text-xs">{post.read_time}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2 group-hover:text-teal-600 transition line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 flex-1 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 text-sm">{post.date}</span>
                      <span className="text-teal-600 text-sm font-medium">Read →</span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 bg-teal-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Stay Informed About Mold Prevention
          </h2>
          <p className="text-teal-100 mb-8">
            Get expert mold prevention tips and remediation advice delivered to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
            />
            <button
              type="submit"
              className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-lg font-semibold transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
