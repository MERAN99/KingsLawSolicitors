import { Link } from 'react-router-dom';

const articles = [
  {
    id: 1,
    date: 'May 20, 2024',
    category: 'Employment',
    title: 'The Future of Remote Work and Cross-Border Contracts.',
    excerpt: 'Understanding the tax implications and jurisdictional complexities when hiring global talent in a borderless workplace environment.',
    imgSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuANBExKx8CgesT7jxTVtAv9bxm8sAgW1ZF9-yClfGsUTSFbW8yHS33EaLeRO8CmcjRlKCpHMeOXvcgPwc0ItxLd4XUmkRmjjjqIaOsooTU01wrvTaM06kXtpmJFPN6LTVSiKjYF2xKb7F7Stpx9B8pt7FeTVzA88x-KGzfzuXWIgU-yGg8Qfw7a44IKhFdh8VCGDmKCOi4Ew95IPASscp1fBa7qoqnFDlfmN9j0ObgDpogRF_Az21tgO75TS71-dV2-7EJBniS9w-mq'
  },
  {
    id: 2,
    date: 'May 15, 2024',
    category: 'Real Estate',
    title: 'Sustainability Regulations in Luxury Real Estate Development.',
    excerpt: 'How new green building mandates are reshaping property acquisitions and development timelines in prime London locations.',
    imgSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMY5XVWWJd9nEzdDnbrbH7hQYGeiI4IYA4XYj84hIm4UBlrRPf5eNpCcDYHaiU2cg6mIHtaeksM6o4bw-fPVdJNlm6P_L_AKOEk8yA3CBsCUjTU0U3WjSd8fjFWcqCKBlsAc9n4d_o9Cv4Yixn7TWP3CEAkm-rSiU8qUaZRGt4Q7apyzKmvn85V3kkIq2SLEYz60lz6-BVHn7-j8C18jGDQlrQCbY_eCe9sMWKUYY3rGfcNTjCB0__CMJc9kaOjavxf_gup5zr-OJh'
  },
  {
    id: 3,
    date: 'May 12, 2024',
    category: 'Corporate Law',
    title: 'M&A Trends: Navigating Regulatory Scrutiny in Tech Mergers.',
    excerpt: 'A strategic guide for corporate leadership navigating the increasingly aggressive antitrust landscape in global technology acquisitions.',
    imgSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2sQ2AO1sTPR-pDW5Da-rQZJOCIPnBGT4VmZIozhcpSePu1Wt7-QMeYMtr4aOmQIyRH1LPoKr3zi9NXBTcQIHM0-8rc7jZMHRvUCBhv_7Bz9yulT_lsNVz7BLkzcFZhOxymsVOJqPrcpmhEezsD85BtYR5ymL7FDMywvsPvpbBNplbB7JQSoiGZXPrOfCQKOW63VvRQq4qDKcW8tyuPN_foDHB3vhslfKPE402oQhsgmwF54J2SdrHb0Yl3DgHD49Yx1ibSNW0PtXO'
  },
  {
    id: 4,
    date: 'May 05, 2024',
    category: 'Family Law',
    title: 'Asset Protection and Multi-Generational Wealth Transfer.',
    excerpt: 'Best practices for High Net Worth Individuals in structuring trusts and estate plans that withstand evolving global tax laws.',
    imgSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCg9xAo3pmzUzuLbIWE-bVw8RE8HY1jtV70j9trILt2ppicIwDnmIjTraUnI6nifNiHN-8iuokIkknRtfcFrDHAhAGLwB_JyWwaN_xxmWqlmCxVLTMZ1VCFq1jCLD7Aii-jl6XjUqtWJoEouT7q1kTLvhnfcMB_0X_K9hXTSJ9aDSRlXUdlA2rU7NWshCqBOR400lt72IIiBqDwoyvoVSDkU1TTgtFS-ZNcS21zZKJPAtvQKtTkA-yoNCGymtSlLrDZI0wRpkIDBIzV'
  }
];

export default function InsightsPage() {
  return (
    <main className="pt-24 sm:pt-32 pb-20">
      {/* Hero Section / Title */}
      <header className="max-w-7xl mx-auto px-6 sm:px-8 mb-16 sm:mb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-3xl">
            <span className="text-secondary font-label text-xs sm:text-sm uppercase tracking-widest mb-4 block">Our Perspectives</span>
            <h1 className="font-headline text-4xl sm:text-5xl md:text-7xl font-bold text-slate-900 dark:text-slate-100 tracking-tight leading-tight mb-6">
              Legal Insights & <br className="hidden sm:block"/>Market Intelligence.
            </h1>
            <p className="text-on-surface-variant text-base sm:text-lg max-w-xl leading-relaxed">
              Expert analysis on evolving regulations, landmark cases, and strategic legal maneuvers across global jurisdictions.
            </p>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex flex-col md:flex-row gap-12 sm:gap-16">
        
        {/* Sidebar Navigation & Newsletter */}
        <aside className="w-full md:w-64 flex-shrink-0 order-2 md:order-1">
          <div className="md:sticky md:top-32">
            
            {/* Categories */}
            <div className="mb-8 sm:mb-10">
              <h2 className="font-headline text-xl sm:text-2xl font-bold mb-2">Practice Areas</h2>
              <p className="text-on-surface-variant text-[10px] sm:text-xs uppercase tracking-widest">Expert Legal Counsel</p>
            </div>
            
            <nav className="flex flex-col space-y-2">
              <button className="group flex items-center justify-between text-amber-700 font-bold border-l-2 border-amber-700 pl-4 py-2 transition-all duration-300">
                <span className="text-xs sm:text-sm uppercase tracking-widest">All Insights</span>
              </button>
              {['Corporate Law', 'Family Law', 'Real Estate', 'Litigation', 'Employment'].map(cat => (
                <button key={cat} className="group flex items-center justify-between text-slate-500 pl-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-300">
                  <span className="text-xs sm:text-sm uppercase tracking-widest">{cat}</span>
                </button>
              ))}
            </nav>

            {/* Newsletter Subscription */}
            <div className="mt-16 sm:mt-20 p-6 sm:p-8 bg-primary-container text-white relative overflow-hidden">
              <h3 className="font-headline text-lg sm:text-xl mb-3 sm:mb-4 relative z-10">Legal Newsletter</h3>
              <p className="text-on-primary-container text-xs sm:text-sm mb-6 relative z-10 font-light">
                Curated legal updates delivered to your inbox monthly.
              </p>
              <form className="relative z-10" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="w-full bg-transparent border-b border-outline-variant/30 py-2 text-sm focus:border-secondary focus:ring-0 outline-none transition-colors placeholder:text-on-primary-container/50 text-white"
                  required
                />
                <button type="submit" className="mt-4 text-secondary text-xs sm:text-sm font-semibold flex items-center gap-2 group">
                  Subscribe <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </button>
              </form>
            </div>
          </div>
        </aside>

        {/* Articles Grid */}
        <section className="flex-grow order-1 md:order-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 sm:gap-y-16">
            
            {/* Featured Article */}
            <article className="md:col-span-2 group cursor-pointer block">
              <div className="relative h-[300px] sm:h-[400px] md:h-[500px] mb-6 sm:mb-8 overflow-hidden">
                <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/0 transition-colors duration-500 z-10"></div>
                <img 
                  alt="Modern law building" 
                  className="w-full h-full object-cover grayscale-[0.2] group-hover:scale-105 transition-transform duration-700 ease-out" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCAId0Ka3rwLleewUG-GSDL5DzMnRKNX-rJlILHtDk5DREbxwOejabPQ4jQ-FOc9UJoP3lPvwB1IGoFJu_IZ_yljCaN2YZf49BGZIZtCzonU0kzxTjhbH-4JlS3oE-9MoY0wqzdhNlybvIoaqVpIEQeVIYZtOS9H0h4xHgg5_rqR-HfAMzzQDT3eNa1AkDzqZ19UPO-739KVNOCvF52KhdPr7lNz83UkO-dNASk4L45VyoIbMi4zJ4WKyxUkTNe19G1OdAv5TQVYuI"
                />
                <div className="absolute bottom-6 sm:bottom-8 left-6 sm:left-8 z-20">
                  <span className="bg-secondary px-3 sm:px-4 py-1 text-[8px] sm:text-[10px] uppercase tracking-[0.2em] text-white font-bold">Featured Insight</span>
                </div>
              </div>
              <div className="flex items-center gap-3 sm:gap-4 text-secondary text-[9px] sm:text-[11px] uppercase tracking-widest mb-3 sm:mb-4">
                <span>May 24, 2024</span>
                <span className="w-1 h-1 bg-outline-variant rounded-full"></span>
                <span>Litigation Strategy</span>
              </div>
              <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4 group-hover:text-secondary transition-colors duration-300 leading-tight">
                Navigating Complex Commercial Disputes in a Post-Digital Economy.
              </h2>
              <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed max-w-3xl">
                As digital assets become integral to corporate balance sheets, the legal framework for dispute resolution must evolve. We examine the current state of international arbitration and emerging precedents in high-stakes litigation.
              </p>
            </article>

            {/* Standard Articles Grid */}
            {articles.map((article) => (
              <article key={article.id} className="group cursor-pointer">
                <div className="aspect-[4/3] mb-4 sm:mb-6 overflow-hidden bg-surface-container-low">
                  <img 
                    alt={article.title} 
                    className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-500" 
                    src={article.imgSrc}
                  />
                </div>
                <div className="flex items-center gap-3 sm:gap-4 text-secondary text-[9px] sm:text-[10px] uppercase tracking-widest mb-3">
                  <span>{article.date}</span>
                  <span className="w-1 h-1 bg-outline-variant rounded-full"></span>
                  <span>{article.category}</span>
                </div>
                <h3 className="font-headline text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 mb-3 group-hover:text-secondary transition-colors duration-300">
                  {article.title}
                </h3>
                <p className="text-on-surface-variant text-sm leading-relaxed line-clamp-3">
                  {article.excerpt}
                </p>
              </article>
            ))}

          </div>

          {/* Pagination */}
          <div className="mt-16 sm:mt-24 flex items-center justify-center sm:justify-between gap-4 sm:gap-8 border-t border-outline-variant/20 pt-8 sm:pt-12">
            <button className="hidden sm:flex items-center gap-2 text-slate-400 cursor-not-allowed uppercase tracking-widest text-xs font-bold" disabled>
              <span className="material-symbols-outlined text-sm">west</span> Previous
            </button>
            <div className="flex gap-2 sm:gap-4">
              <button className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center bg-primary text-white dark:text-slate-900 text-xs font-bold transition-colors hover:bg-primary-container dark:hover:bg-slate-100">01</button>
              <button className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 text-xs font-bold transition-colors">02</button>
              <button className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 text-xs font-bold transition-colors">03</button>
            </div>
            <button className="flex items-center gap-2 text-slate-900 dark:text-slate-100 hover:text-secondary uppercase tracking-widest text-xs font-bold transition-colors">
              Next <span className="material-symbols-outlined text-sm">east</span>
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
