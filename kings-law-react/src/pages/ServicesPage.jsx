import { Link } from 'react-router-dom';

const services = [
  {
    id: 'IM-01',
    icon: 'public',
    title: 'Immigration & Asylum',
    desc: 'Navigating the complexities of international migration with precision and compassion.',
    points: ['Spouse and Family Visas', 'Tier 2 Work Permits', 'Asylum and Human Rights Claims'],
    link: '/services/immigration'
  },
  {
    id: 'CL-02',
    icon: 'gavel',
    title: 'Civil Litigation',
    desc: 'Resolving disputes through meticulous strategy and robust representation.',
    points: ['Contractual Disputes', 'Professional Negligence', 'Debt Recovery Actions'],
    link: '/services/litigation'
  },
  {
    id: 'RE-03',
    icon: 'domain',
    title: 'Conveyancing',
    desc: 'Streamlined property transactions for residential and commercial interests.',
    points: ['Residential Sales & Purchases', 'Commercial Leasehold', 'Portfolio Management'],
    link: '/services/conveyancing'
  },
  {
    id: 'EL-04',
    icon: 'work',
    title: 'Employment Law',
    desc: 'Protecting the rights of employees and employers in the modern workplace.',
    points: ['Unfair Dismissal Claims', 'Settlement Agreements', 'Discrimination Cases'],
    link: '/services/employment'
  },
  {
    id: 'FL-05',
    icon: 'family_restroom',
    title: 'Family Law',
    desc: 'Sensitive and professional guidance through personal transitions.',
    points: ['Divorce and Separation', 'Child Arrangement Orders', 'Financial Settlements'],
    link: '/services/family'
  },
  {
    id: 'PD-06',
    icon: 'home_work',
    title: 'Property Disputes',
    desc: 'Expert advocacy for boundary, landlord, and tenant disagreements.',
    points: ['Possession Proceedings', 'Boundary Disputes', 'Right of Way Issues'],
    link: '/services/property-disputes'
  }
];

export default function ServicesPage() {
  return (
    <main className="pt-24 sm:pt-32 bg-background min-h-screen">
      {/* Hero Section */}
      <header className="max-w-7xl mx-auto px-6 sm:px-8 mb-16 sm:mb-24">
        <div className="max-w-3xl">
          <span className="text-secondary font-label text-xs sm:text-sm uppercase tracking-[0.2em] mb-4 block">Expert Legal Counsel</span>
          <h1 className="font-headline text-4xl sm:text-5xl md:text-7xl text-slate-900 dark:text-slate-100 leading-tight mb-6 sm:mb-8 tracking-tight">Our Legal Services</h1>
          <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed font-light">
            Bespoke legal solutions tailored to your unique requirements. We combine traditional legal rigor with a modern, client-focused approach to deliver exceptional outcomes.
          </p>
        </div>
      </header>
      
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex flex-col md:flex-row gap-8 sm:gap-16">
        {/* SideNavBar (Practice Areas) */}
        <aside className="md:w-64 md:flex-shrink-0 md:sticky md:top-32 md:h-[calc(100vh-8rem)]">
          <div className="flex flex-col space-y-6 sm:space-y-8">
            <div>
              <h2 className="font-headline text-xl sm:text-2xl text-slate-900 dark:text-slate-100 mb-1 border-b border-outline-variant/30 pb-4 md:border-none md:pb-0">Practice Areas</h2>
              <p className="text-[10px] sm:text-xs font-label uppercase tracking-widest text-secondary hidden md:block">Expert Legal Counsel</p>
            </div>
            
            <nav className="flex flex-row overflow-x-auto pb-4 md:pb-0 md:flex-col md:space-y-4 md:overflow-visible gap-6 md:gap-0 hide-scrollbar">
              <span className="text-amber-700 font-bold border-b-2 md:border-b-0 md:border-l-2 border-amber-700 pb-2 md:pb-0 md:pl-4 md:py-1 transition-all flex-shrink-0">All Services</span>
              <span className="text-slate-500 pb-2 md:pb-0 md:pl-4 md:py-1 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all flex-shrink-0 cursor-pointer">Corporate Law</span>
              <span className="text-slate-500 pb-2 md:pb-0 md:pl-4 md:py-1 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all flex-shrink-0 cursor-pointer">Family Law</span>
              <span className="text-slate-500 pb-2 md:pb-0 md:pl-4 md:py-1 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all flex-shrink-0 cursor-pointer">Real Estate</span>
              <span className="text-slate-500 pb-2 md:pb-0 md:pl-4 md:py-1 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all flex-shrink-0 cursor-pointer">Litigation</span>
              <span className="text-slate-500 pb-2 md:pb-0 md:pl-4 md:py-1 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all flex-shrink-0 cursor-pointer">Employment</span>
            </nav>
          </div>
        </aside>
        
        {/* Services Content Grid */}
        <section className="flex-1 pb-24 sm:pb-32">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 sm:gap-8">
            {services.map((service) => (
              <div key={service.id} className="bg-surface-container-lowest p-8 sm:p-10 border-l-2 border-transparent hover:border-secondary transition-all duration-500 card-hover-effect flex flex-col h-full ring-1 ring-outline-variant/10">
                <div className="mb-6 sm:mb-8 flex justify-between items-start">
                  <span className="material-symbols-outlined text-secondary text-3xl sm:text-4xl">{service.icon}</span>
                  <span className="text-[10px] font-label uppercase tracking-widest text-outline">{service.id}</span>
                </div>
                
                <h3 className="font-headline text-xl sm:text-2xl text-slate-900 dark:text-slate-100 mb-3 sm:mb-4">{service.title}</h3>
                <p className="text-sm sm:text-base text-on-surface-variant mb-6 sm:mb-8 leading-relaxed font-light">{service.desc}</p>
                
                <ul className="space-y-3 mb-8 sm:mb-10 flex-grow">
                  {service.points.map((point, idx) => (
                    <li key={idx} className="flex items-start sm:items-center text-sm text-on-surface-variant">
                      <span className="material-symbols-outlined text-secondary mr-2 sm:mr-3 text-base sm:text-lg flex-shrink-0">check_small</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-outline-variant/20">
                  <Link to={service.link} className="text-secondary text-xs sm:text-sm font-semibold border-b border-secondary pb-1 hover:text-primary hover:border-primary transition-all">
                    Learn More
                  </Link>
                  <Link to={service.link} className="material-symbols-outlined text-outline-variant hover:text-secondary transition-colors text-xl">
                    arrow_forward
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
      
      {/* Featured Consultation CTA */}
      <section className="bg-primary-container text-on-primary-container py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-8 sm:gap-12">
          <div className="max-w-2xl text-center md:text-left">
            <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl text-white mb-4 sm:mb-6">Unrivalled Legal Expertise Awaits</h2>
            <p className="text-on-primary-container text-base sm:text-lg opacity-80 leading-relaxed font-light">
              Our solicitors are ready to discuss your case. We provide an initial assessment to understand your objectives and map out the most efficient legal path forward.
            </p>
          </div>
          <div className="flex-shrink-0 w-full md:w-auto">
            <Link 
              to="/contact" 
              className="block w-full text-center bg-secondary text-white dark:text-slate-900 px-8 sm:px-10 py-4 sm:py-5 font-medium text-base sm:text-lg tracking-wide hover:bg-secondary-fixed-dim transition-colors duration-300"
            >
              Schedule a Free Case Review
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
