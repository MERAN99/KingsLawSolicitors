import { Link } from 'react-router-dom';

export default function ServiceDetailPage() {
  return (
    <main className="pt-20 sm:pt-24 bg-surface dark:bg-slate-900">
      {/* Hero Section */}
      <section className="relative min-h-[500px] sm:min-h-[716px] flex items-center bg-primary-container overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <img 
            alt="Legal Library" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBlEgUDcTy_eAX5T0kcaihykAEsZHXeOI7A_P9EW-5FZ2VfjvNq1R4aYBr4d1UUqKmtFgZYBiai6Ljn4hC9LpxwFhmyA8NOr8eN8MDsA496rG8_yZPXi8mzefQL5UY1f661n20Fe7NV1nc9fDuOcadqsYunjSRL5pfIyHAZ7bGPlKL2rFHITxudQ9MB_JcO-UoXICh1l_IWozpVwhTm7UCqz6hzKYNkhNQpV5X6TN7ltk6i_JCuC5_K0lK35kCytTV6OGtVqWV3rVOJ"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-primary via-primary-container to-transparent opacity-90"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-6 sm:px-8 py-16 sm:py-20 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-secondary tracking-[0.3em] uppercase text-[10px] sm:text-xs font-semibold mb-4 sm:mb-6 block">Practice Area</span>
            <h1 className="text-4xl sm:text-5xl md:text-7xl text-white font-serif leading-tight mb-6 sm:mb-8">Immigration & <br/><span className="italic text-secondary-fixed">Asylum Law</span></h1>
            <p className="text-on-primary-container text-base sm:text-xl max-w-xl leading-relaxed font-light mb-8 sm:mb-10">
              Navigating the complexities of global movement with precision, empathy, and unwavering legal expertise. We secure your future where it matters most.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
              <Link to="/contact" className="bg-primary text-on-primary px-8 sm:px-10 py-4 font-medium hover:bg-white hover:text-primary transition-colors text-center">
                Start Your Application
              </Link>
              <a href="#success-stories" className="text-secondary border-b border-secondary py-4 font-medium flex items-center justify-center sm:justify-start gap-2 hover:translate-x-2 transition-transform">
                View Success Stories <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Content & SideNav Layout */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 py-16 sm:py-32">
        <div className="flex flex-col lg:flex-row gap-12 sm:gap-20">
          
          {/* SideNav (Sticky Desktop, Horizontal Nav Mobile) */}
          <aside className="w-full lg:w-64 shrink-0">
            <div className="lg:sticky lg:top-32">
              <div className="mb-6 sm:mb-10 hidden lg:block">
                <h3 className="font-serif text-xl sm:text-2xl text-primary mb-2">Practice Areas</h3>
                <p className="text-[10px] sm:text-xs text-slate-500 uppercase tracking-widest">Expert Legal Counsel</p>
              </div>
              
              <nav className="flex flex-row overflow-x-auto pb-4 lg:pb-0 lg:flex-col lg:space-y-4 gap-6 lg:gap-0 hide-scrollbar border-b border-outline-variant/20 lg:border-none">
                <Link to="/services" className="flex items-center gap-2 lg:gap-4 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 lg:py-3 lg:pl-4 transition-all whitespace-nowrap lg:whitespace-normal">
                  <span className="material-symbols-outlined text-base lg:text-lg hidden lg:block">business_center</span>
                  <span className="text-[10px] lg:text-xs uppercase tracking-widest font-bold">Corporate Law</span>
                </Link>
                <Link to="/services" className="flex items-center gap-2 lg:gap-4 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 lg:py-3 lg:pl-4 transition-all whitespace-nowrap lg:whitespace-normal">
                  <span className="material-symbols-outlined text-base lg:text-lg hidden lg:block">family_restroom</span>
                  <span className="text-[10px] lg:text-xs uppercase tracking-widest font-bold">Family Law</span>
                </Link>
                <div className="flex items-center gap-2 lg:gap-4 text-amber-700 bg-amber-50 dark:bg-amber-900/20 lg:border-l-2 border-amber-700 lg:py-3 lg:pl-4 transition-all pb-2 lg:pb-3 border-b-2 lg:border-b-0 whitespace-nowrap lg:whitespace-normal relative top-[1px] lg:top-auto">
                  <span className="material-symbols-outlined text-base lg:text-lg hidden lg:block">public</span>
                  <span className="text-[10px] lg:text-xs uppercase tracking-widest font-bold">Immigration</span>
                </div>
                <Link to="/services" className="flex items-center gap-2 lg:gap-4 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 lg:py-3 lg:pl-4 transition-all whitespace-nowrap lg:whitespace-normal">
                  <span className="material-symbols-outlined text-base lg:text-lg hidden lg:block">gavel</span>
                  <span className="text-[10px] lg:text-xs uppercase tracking-widest font-bold">Litigation</span>
                </Link>
              </nav>
            </div>
          </aside>

          {/* Content Area */}
          <div className="flex-1 min-w-0">
            <div className="prose prose-slate dark:prose-invert max-w-none">
              <h2 className="text-3xl sm:text-4xl font-serif text-primary mb-6 sm:mb-10 leading-snug">Expertise in International Mobility and Human Rights</h2>
              <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed sm:leading-loose mb-12 font-light">
                Kings Law Solicitors offers a bespoke approach to Immigration and Asylum law. In an era of ever-shifting regulations and global uncertainty, our firm provides a stable anchor. We represent corporate entities seeking to relocate key talent and individuals pursuing safety or a new chapter in life. Our methodology combines rigorous legal analysis with a profound understanding of the human element behind every case.
              </p>

              {/* Bento Grid for Offerings */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[1px] bg-outline-variant/20 mb-16 sm:mb-20">
                <div className="bg-surface-container-low p-8 sm:p-10 border-l-[3px] border-secondary hover:bg-surface-container-lowest transition-colors duration-500 h-full">
                  <span className="material-symbols-outlined text-secondary text-3xl mb-4 sm:mb-6">flight_takeoff</span>
                  <h4 className="font-serif text-lg sm:text-xl mb-3 sm:mb-4 text-primary">Corporate Immigration</h4>
                  <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm text-on-surface-variant font-medium">
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-secondary flex-shrink-0"></span> Skilled Worker Visas</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-secondary flex-shrink-0"></span> Sponsor License Applications</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-secondary flex-shrink-0"></span> Intra-company Transfers</li>
                  </ul>
                </div>
                
                <div className="bg-surface-container-low p-8 sm:p-10 border-l-[3px] border-primary hover:bg-surface-container-lowest transition-colors duration-500 h-full">
                  <span className="material-symbols-outlined text-primary text-3xl mb-4 sm:mb-6">shield_person</span>
                  <h4 className="font-serif text-lg sm:text-xl mb-3 sm:mb-4 text-primary">Asylum & Protection</h4>
                  <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm text-on-surface-variant font-medium">
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary flex-shrink-0"></span> Refugee Status Claims</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary flex-shrink-0"></span> Humanitarian Protection</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary flex-shrink-0"></span> Human Rights Appeals</li>
                  </ul>
                </div>
                
                <div className="bg-surface-container-low p-8 sm:p-10 border-l-[3px] border-primary hover:bg-surface-container-lowest transition-colors duration-500 h-full">
                  <span className="material-symbols-outlined text-primary text-3xl mb-4 sm:mb-6">diversity_3</span>
                  <h4 className="font-serif text-lg sm:text-xl mb-3 sm:mb-4 text-primary">Family Migration</h4>
                  <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm text-on-surface-variant font-medium">
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary flex-shrink-0"></span> Spouse & Partner Visas</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary flex-shrink-0"></span> Dependant Applications</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary flex-shrink-0"></span> Family Reunion</li>
                  </ul>
                </div>
                
                <div className="bg-surface-container-low p-8 sm:p-10 border-l-[3px] border-secondary hover:bg-surface-container-lowest transition-colors duration-500 h-full">
                  <span className="material-symbols-outlined text-secondary text-3xl mb-4 sm:mb-6">verified_user</span>
                  <h4 className="font-serif text-lg sm:text-xl mb-3 sm:mb-4 text-primary">Citizenship</h4>
                  <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm text-on-surface-variant font-medium">
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-secondary flex-shrink-0"></span> Naturalisation</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-secondary flex-shrink-0"></span> Indefinite Leave to Remain</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-secondary flex-shrink-0"></span> British Passport Services</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section - Asymmetric Layout */}
      <section className="bg-surface-container-lowest py-20 sm:py-32 border-y border-outline-variant/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="flex flex-col lg:flex-row gap-12 sm:gap-16 items-center">
            <div className="w-full lg:w-1/2 order-2 lg:order-1 hidden sm:block">
              <img 
                alt="Solicitor meeting" 
                className="w-full aspect-square object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDyBs0SSAjj9Yk3qVIgQkOOR_cQj0LDRA_VX_jsUq0mHN2MkbSb8EV84ucF3Nw_Gv84vbqunlrBY5CqpCSSON6XksygUGrlrf5nW0kh_cBEuTd8r1UGONcmsu6NwDgv01_Pv2tEcfas_FU3Oze6mt8mWUIW5GywXaveZobn6HXYLS6y6-ffux2xLRevf01e-pf-zn__UVMLh1BeQyxOPVU07aKR0FiSvCkZgPBDXRzhoO_78x0flpzTIhJUQPeTeWltYcU2JwLheiH"
              />
            </div>
            
            <div className="w-full lg:w-1/2 order-1 lg:order-2">
              <span className="text-secondary tracking-[0.3em] uppercase text-[10px] sm:text-xs font-semibold mb-4 sm:mb-6 block">Why Choose Kings Law</span>
              <h2 className="text-3xl sm:text-4xl font-serif text-primary mb-8 sm:mb-10">The Kings Law Advantage</h2>
              
              <div className="space-y-8 sm:space-y-12">
                <div className="flex gap-4 sm:gap-6">
                  <span className="text-3xl sm:text-4xl font-serif text-secondary/30 mt-1">01</span>
                  <div>
                    <h5 className="text-lg sm:text-xl font-serif mb-2 text-primary">Strategy-Led Advocacy</h5>
                    <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed font-light">We don't just fill forms; we build robust legal strategies designed to withstand the highest levels of scrutiny.</p>
                  </div>
                </div>
                
                <div className="flex gap-4 sm:gap-6">
                  <span className="text-3xl sm:text-4xl font-serif text-secondary/30 mt-1">02</span>
                  <div>
                    <h5 className="text-lg sm:text-xl font-serif mb-2 text-primary">Global Network</h5>
                    <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed font-light">Our reach extends beyond borders, providing localized knowledge within a global legal framework.</p>
                  </div>
                </div>
                
                <div className="flex gap-4 sm:gap-6">
                  <span className="text-3xl sm:text-4xl font-serif text-secondary/30 mt-1">03</span>
                  <div>
                    <h5 className="text-lg sm:text-xl font-serif mb-2 text-primary">Unmatched Success Rate</h5>
                    <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed font-light">Our record in complex asylum appeals and corporate sponsor licensing is recognized across the industry.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 sm:py-32 bg-primary text-white text-center">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <h2 className="text-3xl sm:text-4xl md:text-6xl text-on-primary font-serif mb-6 sm:mb-8 leading-tight">Secure Your Presence on the <span className="italic text-secondary">Global Stage</span></h2>
          <p className="text-on-primary-container text-base sm:text-lg mb-10 sm:mb-12 max-w-2xl mx-auto font-light">
            Every immigration journey starts with a single, decisive step. Consult with our specialist solicitors today to explore your options.
          </p>
          <Link to="/contact" className="inline-block bg-secondary text-on-secondary dark:text-slate-900 px-8 sm:px-12 py-4 sm:py-5 text-sm font-bold tracking-widest uppercase hover:bg-secondary-fixed transition-all active:scale-95 shadow-2xl">
            Book a Consultation
          </Link>
        </div>
      </section>
    </main>
  );
}
