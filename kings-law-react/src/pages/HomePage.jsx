import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-primary-container dark:bg-slate-950">
        <div className="absolute inset-0 opacity-20 dark:opacity-30 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,#C5A059_0%,transparent_50%)]"></div>
          <img
            alt="Legal office background"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvITGzwoOV4bgBuEMB5nDGta-98Ty3apKKixs5hRY8XSKWn3sIoorLu16yzbqdrFJqQjYEZP5-pYnvox6GAodMjjjqx4D5atWY4tB3TpU0QJX5nDaC0uLVTH8KDKI0Ccy5ewpmVyyk_zSUsp_3FBMMvKLrI_XCnz_Wq89sWflWetJQotOXhyq-cJH9rdnxDUYFi18S1fpJJjqtTOLErFgcII5dpDn5ii2Kl2YEDWHysvyA9086as9tfR5mAq7nWb_6JCpkxvZVm6aX"
          />
        </div>
        <div className="relative w-full max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 flex flex-col justify-center py-12">
            <span className="text-secondary font-label text-xs sm:text-sm uppercase tracking-[0.3em] mb-6 block">
              Est. 1994 • Distinguished Counsel
            </span>
            <h1 className="font-headline text-5xl sm:text-6xl md:text-8xl text-white dark:text-slate-100 leading-[1.1] tracking-tight mb-8">
              Expert Legal Advice <br />
              <span className="italic text-secondary-fixed-dim">You Can Trust</span>
            </h1>
            <p className="text-on-primary-container dark:text-slate-300 text-lg sm:text-xl md:text-2xl max-w-2xl leading-relaxed mb-12">
              Specialists in Immigration, Litigation, Conveyancing, and Family Law. Bespoke solutions for complex legal challenges.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
              <Link
                to="/contact"
                className="bg-secondary px-8 sm:px-10 py-4 sm:py-5 text-on-secondary dark:text-slate-900 font-medium tracking-wide hover:bg-secondary-fixed-dim transition-all text-center"
              >
                Book Consultation
              </Link>
              <Link
                to="/services"
                className="border border-outline-variant/30 text-white px-8 sm:px-10 py-4 sm:py-5 font-medium tracking-wide hover:bg-white/5 transition-all text-center"
              >
                Get Legal Help
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 sm:gap-16">
            <div className="flex items-center space-x-6 group">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-surface-container-low flex items-center justify-center text-secondary flex-shrink-0">
                <span className="material-symbols-outlined text-3xl sm:text-4xl">history</span>
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-headline font-bold text-primary">30+</h3>
                <p className="text-on-surface-variant font-label uppercase tracking-widest text-[10px] sm:text-xs mt-1">Years of Experience</p>
              </div>
            </div>
            <div className="flex items-center space-x-6 group md:border-l border-outline-variant/20 md:pl-16">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-surface-container-low flex items-center justify-center text-secondary flex-shrink-0">
                <span className="material-symbols-outlined text-3xl sm:text-4xl">gavel</span>
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-headline font-bold text-primary">6000+</h3>
                <p className="text-on-surface-variant font-label uppercase tracking-widest text-[10px] sm:text-xs mt-1">Cases Handled</p>
              </div>
            </div>
            <div className="flex items-center space-x-6 group border-t sm:border-t-0 pt-8 sm:pt-0 sm:col-span-2 md:col-span-1 md:border-l border-outline-variant/20 md:pl-16">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-surface-container-low flex items-center justify-center text-secondary flex-shrink-0">
                <span className="material-symbols-outlined text-3xl sm:text-4xl">group</span>
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-headline font-bold text-primary">Qualified</h3>
                <p className="text-on-surface-variant font-label uppercase tracking-widest text-[10px] sm:text-xs mt-1">Legal Team</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 sm:py-32 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 sm:mb-20 gap-8">
            <div className="max-w-2xl">
              <span className="text-secondary font-label text-xs sm:text-sm uppercase tracking-widest block mb-4">Our Practice</span>
              <h2 className="font-headline text-4xl sm:text-5xl text-primary leading-tight">Specialized expertise across diverse practice areas.</h2>
            </div>
            <Link to="/services" className="text-secondary border-b border-secondary pb-1 font-medium hover:text-primary hover:border-primary transition-all">
              View All Services
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-outline-variant/10">
            {/* Service 1 */}
            <div className="bg-surface p-8 sm:p-12 hover:bg-surface-container-highest transition-all group flex flex-col h-full">
              <span className="material-symbols-outlined text-secondary text-4xl mb-8">travel_explore</span>
              <h3 className="font-headline text-xl sm:text-2xl mb-4 text-primary">Immigration & Asylum</h3>
              <p className="text-on-surface-variant leading-relaxed mb-8 flex-grow">Navigating complex UK immigration laws with precision, from visa applications to asylum appeals.</p>
              <Link to="/services/immigration" className="text-secondary flex items-center space-x-2 group-hover:translate-x-2 transition-transform w-max">
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-widest">Learn More</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </Link>
            </div>
            
            {/* Service 2 */}
            <div className="bg-surface p-8 sm:p-12 hover:bg-surface-container-highest transition-all group flex flex-col h-full">
              <span className="material-symbols-outlined text-secondary text-4xl mb-8">balance</span>
              <h3 className="font-headline text-xl sm:text-2xl mb-4 text-primary">Civil Litigation</h3>
              <p className="text-on-surface-variant leading-relaxed mb-8 flex-grow">Strategic representation for commercial and individual disputes, ensuring your rights are protected.</p>
              <Link to="/services/litigation" className="text-secondary flex items-center space-x-2 group-hover:translate-x-2 transition-transform w-max">
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-widest">Learn More</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </Link>
            </div>
            
            {/* Service 3 */}
            <div className="bg-surface p-8 sm:p-12 hover:bg-surface-container-highest transition-all group flex flex-col h-full">
              <span className="material-symbols-outlined text-secondary text-4xl mb-8">domain</span>
              <h3 className="font-headline text-xl sm:text-2xl mb-4 text-primary">Conveyancing</h3>
              <p className="text-on-surface-variant leading-relaxed mb-8 flex-grow">Efficient property law services for seamless residential and commercial real estate transactions.</p>
              <Link to="/services/conveyancing" className="text-secondary flex items-center space-x-2 group-hover:translate-x-2 transition-transform w-max">
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-widest">Learn More</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </Link>
            </div>
            
            {/* Service 4 */}
            <div className="bg-surface p-8 sm:p-12 hover:bg-surface-container-highest transition-all group flex flex-col h-full">
              <span className="material-symbols-outlined text-secondary text-4xl mb-8">work</span>
              <h3 className="font-headline text-xl sm:text-2xl mb-4 text-primary">Employment Law</h3>
              <p className="text-on-surface-variant leading-relaxed mb-8 flex-grow">Expert counsel for employers and employees on contracts, dismissals, and workplace rights.</p>
              <Link to="/services/employment" className="text-secondary flex items-center space-x-2 group-hover:translate-x-2 transition-transform w-max">
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-widest">Learn More</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </Link>
            </div>
            
            {/* Service 5 */}
            <div className="bg-surface p-8 sm:p-12 hover:bg-surface-container-highest transition-all group flex flex-col h-full">
              <span className="material-symbols-outlined text-secondary text-4xl mb-8">family_restroom</span>
              <h3 className="font-headline text-xl sm:text-2xl mb-4 text-primary">Family Law</h3>
              <p className="text-on-surface-variant leading-relaxed mb-8 flex-grow">Compassionate support for matrimonial matters, child custody, and financial settlements.</p>
              <Link to="/services/family" className="text-secondary flex items-center space-x-2 group-hover:translate-x-2 transition-transform w-max">
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-widest">Learn More</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </Link>
            </div>
            
            {/* CTA Box */}
            <div className="bg-primary-container p-8 sm:p-12 flex flex-col justify-center text-white">
              <h3 className="font-headline text-2xl sm:text-3xl mb-6 italic">Need advice on a different matter?</h3>
              <p className="text-on-primary-container mb-10 leading-relaxed">Our multidisciplinary team can assist with a wide range of legal complexities.</p>
              <Link to="/contact" className="bg-secondary text-white dark:text-slate-900 py-4 px-8 text-sm font-bold tracking-widest uppercase hover:bg-secondary-fixed-dim transition-all text-center w-max">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* The Journey to Justice */}
      <section className="py-24 sm:py-32 bg-surface-container-lowest relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
          <div className="text-center mb-16 sm:mb-24">
            <span className="text-secondary font-label text-xs sm:text-sm uppercase tracking-[0.3em] block mb-4">The Process</span>
            <h2 className="font-headline text-4xl sm:text-5xl md:text-6xl text-primary leading-tight">The Journey to Justice</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 sm:gap-16 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-[44px] sm:top-12 left-0 w-full h-px bg-gradient-to-r from-transparent via-outline-variant/40 to-transparent -z-10"></div>
            
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-surface-container-low border border-outline-variant/30 flex items-center justify-center text-secondary mb-6 sm:mb-8 transition-all duration-500 group-hover:bg-primary group-hover:text-white group-hover:shadow-2xl group-hover:-translate-y-2">
                <span className="material-symbols-outlined text-3xl sm:text-4xl">person_add</span>
              </div>
              <div className="px-4">
                <span className="text-secondary font-label text-xs uppercase tracking-widest mb-3 block opacity-80 dark:opacity-100 font-medium">Step 01</span>
                <h3 className="font-headline text-xl sm:text-2xl text-primary mb-4">Create Account</h3>
                <p className="text-on-surface-variant leading-relaxed text-sm sm:text-base">Begin your legal journey by setting up a secure profile in our client portal. Your information is protected by industry-leading encryption.</p>
              </div>
            </div>
            
            {/* Step 2 */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-surface-container-low border border-outline-variant/30 flex items-center justify-center text-secondary mb-6 sm:mb-8 transition-all duration-500 group-hover:bg-primary group-hover:text-white group-hover:shadow-2xl group-hover:-translate-y-2">
                <span className="material-symbols-outlined text-3xl sm:text-4xl">description</span>
              </div>
              <div className="px-4">
                <span className="text-secondary font-label text-xs uppercase tracking-widest mb-3 block opacity-80 dark:opacity-100 font-medium">Step 02</span>
                <h3 className="font-headline text-xl sm:text-2xl text-primary mb-4">Submit Your Case</h3>
                <p className="text-on-surface-variant leading-relaxed text-sm sm:text-base">Provide the details of your legal matter through our intuitive intake forms. Upload any relevant documents directly to your case file.</p>
              </div>
            </div>
            
            {/* Step 3 */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-surface-container-low border border-outline-variant/30 flex items-center justify-center text-secondary mb-6 sm:mb-8 transition-all duration-500 group-hover:bg-primary group-hover:text-white group-hover:shadow-2xl group-hover:-translate-y-2">
                <span className="material-symbols-outlined text-3xl sm:text-4xl">handshake</span>
              </div>
              <div className="px-4">
                <span className="text-secondary font-label text-xs uppercase tracking-widest mb-3 block opacity-80 dark:opacity-100 font-medium">Step 03</span>
                <h3 className="font-headline text-xl sm:text-2xl text-primary mb-4">Get Expert Help</h3>
                <p className="text-on-surface-variant leading-relaxed text-sm sm:text-base">Connect with a specialized solicitor who will review your case and provide strategic counsel. Track every update in real-time.</p>
              </div>
            </div>
          </div>
          
          <div className="mt-16 sm:mt-20 text-center">
            <Link to="/contact" className="inline-block bg-primary text-white dark:text-slate-900 px-8 sm:px-12 py-4 sm:py-5 text-xs sm:text-sm font-bold tracking-[0.2em] uppercase hover:bg-secondary-container hover:text-on-secondary-container transition-all shadow-lg w-full sm:w-auto">
              Start Your Journey
            </Link>
          </div>
        </div>
        
        {/* Decorative subtle pattern */}
        <div className="absolute bottom-0 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-secondary/10 dark:bg-secondary/20 rounded-full blur-[80px] sm:blur-[100px] -z-10"></div>
        <div className="absolute top-0 left-0 w-64 h-64 sm:w-96 sm:h-96 bg-primary/5 dark:bg-primary/20 rounded-full blur-[80px] sm:blur-[100px] -z-10"></div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 sm:py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 sm:gap-24 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="absolute -top-8 -left-8 sm:-top-12 sm:-left-12 w-32 h-32 sm:w-48 sm:h-48 bg-secondary/10 dark:bg-secondary/20 -z-10"></div>
              <img 
                alt="Legal professional portrait" 
                className="w-full shadow-2xl grayscale hover:grayscale-0 transition-all duration-700" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOsbqnv_XyVXitNFdXHw87XjPizWPhIWULpvl2QwZKZ7v3Czg5O4W0ZpUD5y_9_Ve5h61k8veo3uoFoRXyNgllch66imOPna_L5muIaQif4T6au0G0nkGhgBRVW8zf-K8Ax-Y_14ecVWAazivMziz9ayfD_3wtNTDxX6kI1LdXXZ3JCnKfsSdRc0gVPPNSIIvE1NehYs3mIYl96XFqDvxrju8exZdJToU2vFF6ZrC-5BfpQmF_XNGsVNggtqFvio0A77zb3bG_F7_F" 
              />
              <div className="absolute -bottom-6 -right-6 sm:-bottom-10 sm:-right-10 bg-primary dark:bg-slate-900 p-6 sm:p-10 hidden md:block max-w-[80%]">
                <p className="text-white dark:text-slate-100 font-headline text-lg sm:text-xl leading-snug">"Uncompromising integrity in every case we represent."</p>
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <span className="text-secondary font-label text-xs sm:text-sm uppercase tracking-widest block mb-4">Why Kings Law</span>
              <h2 className="font-headline text-4xl sm:text-5xl text-primary mb-10 sm:mb-12 leading-tight">A standard of excellence in legal advocacy.</h2>
              
              <div className="space-y-8 sm:space-y-12">
                <div className="flex gap-4 sm:gap-6">
                  <span className="material-symbols-outlined text-secondary text-2xl sm:text-3xl flex-shrink-0">workspace_premium</span>
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-primary mb-2">Experienced Solicitors</h4>
                    <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed">Senior-level attention on every case, ensuring years of tactical knowledge work in your favor.</p>
                  </div>
                </div>
                
                <div className="flex gap-4 sm:gap-6">
                  <span className="material-symbols-outlined text-secondary text-2xl sm:text-3xl flex-shrink-0">payments</span>
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-primary mb-2">Transparent Pricing</h4>
                    <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed">No hidden fees or surprises. We provide clear, upfront cost structures tailored to your needs.</p>
                  </div>
                </div>
                
                <div className="flex gap-4 sm:gap-6">
                  <span className="material-symbols-outlined text-secondary text-2xl sm:text-3xl flex-shrink-0">bolt</span>
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-primary mb-2">Fast Service</h4>
                    <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed">We understand that legal matters are time-sensitive. We move with speed and precision.</p>
                  </div>
                </div>
                
                <div className="flex gap-4 sm:gap-6">
                  <span className="material-symbols-outlined text-secondary text-2xl sm:text-3xl flex-shrink-0">person_pin_circle</span>
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-primary mb-2">Client-Focused Approach</h4>
                    <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed">Your outcome is our priority. We offer personalized legal strategies for your unique situation.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 sm:py-32 bg-surface-container-low overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center mb-16 sm:mb-24">
            <span className="text-secondary font-label text-xs sm:text-sm uppercase tracking-widest block mb-4">Testimonials</span>
            <h2 className="font-headline text-4xl sm:text-5xl text-primary">Voices of Trust</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
            {/* Testimonial 1 */}
            <div className="bg-surface p-8 sm:p-12 border-t-4 border-secondary">
              <div className="flex mb-6">
                {[1, 2, 3, 4, 5].map(i => (
                  <span key={i} className="material-symbols-outlined text-secondary" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                ))}
              </div>
              <p className="text-base sm:text-lg text-primary italic leading-relaxed mb-8">"Their immigration team handled my case with absolute professionalism. I felt supported every step of the way during a very stressful time."</p>
              <div className="border-t border-outline-variant/20 pt-6">
                <p className="font-bold text-primary">Marcus H.</p>
                <p className="text-[10px] sm:text-xs font-label uppercase tracking-widest text-on-surface-variant mt-1">Business Visa Client</p>
              </div>
            </div>
            
            {/* Testimonial 2 */}
            <div className="bg-surface p-8 sm:p-12 border-t-4 border-secondary md:translate-y-8">
              <div className="flex mb-6">
                {[1, 2, 3, 4, 5].map(i => (
                  <span key={i} className="material-symbols-outlined text-secondary" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                ))}
              </div>
              <p className="text-base sm:text-lg text-primary italic leading-relaxed mb-8">"Kings Law provided exceptional litigation services for our company. Their attention to detail saved us months of legal battles."</p>
              <div className="border-t border-outline-variant/20 pt-6">
                <p className="font-bold text-primary">Sarah J.</p>
                <p className="text-[10px] sm:text-xs font-label uppercase tracking-widest text-on-surface-variant mt-1">Corporate Director</p>
              </div>
            </div>
            
            {/* Testimonial 3 */}
            <div className="bg-surface p-8 sm:p-12 border-t-4 border-secondary">
              <div className="flex mb-6">
                {[1, 2, 3, 4, 5].map(i => (
                  <span key={i} className="material-symbols-outlined text-secondary" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                ))}
              </div>
              <p className="text-base sm:text-lg text-primary italic leading-relaxed mb-8">"Seamless conveyancing for our first home. The process was explained clearly and the communication was second to none."</p>
              <div className="border-t border-outline-variant/20 pt-6">
                <p className="font-bold text-primary">David & Emma L.</p>
                <p className="text-[10px] sm:text-xs font-label uppercase tracking-widest text-on-surface-variant mt-1">Homeowners</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent News & Insights */}
      <section className="py-24 sm:py-32 bg-surface-container-lowest border-t border-outline-variant/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 sm:mb-20 gap-8">
            <div className="max-w-2xl">
              <span className="text-secondary font-label text-xs sm:text-sm uppercase tracking-widest block mb-4">Latest Updates</span>
              <h2 className="font-headline text-4xl sm:text-5xl text-slate-900 dark:text-slate-100 leading-tight">Legal News & Insights.</h2>
            </div>
            <Link to="/insights" className="text-secondary border-b border-secondary pb-1 font-medium hover:text-primary hover:border-primary transition-all">
              View All News
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Article 1 */}
            <Link to="/insights" className="group cursor-pointer block">
              <div className="aspect-[4/3] mb-4 overflow-hidden bg-surface-container-low">
                <img alt="Legal News 1" className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuANBExKx8CgesT7jxTVtAv9bxm8sAgW1ZF9-yClfGsUTSFbW8yHS33EaLeRO8CmcjRlKCpHMeOXvcgPwc0ItxLd4XUmkRmjjjqIaOsooTU01wrvTaM06kXtpmJFPN6LTVSiKjYF2xKb7F7Stpx9B8pt7FeTVzA88x-KGzfzuXWIgU-yGg8Qfw7a44IKhFdh8VCGDmKCOi4Ew95IPASscp1fBa7qoqnFDlfmN9j0ObgDpogRF_Az21tgO75TS71-dV2-7EJBniS9w-mq" />
              </div>
              <div className="flex items-center gap-3 text-secondary text-[9px] sm:text-[10px] uppercase tracking-widest mb-3">
                <span>May 20, 2024</span><span className="w-1 h-1 bg-outline-variant rounded-full"></span><span>Employment</span>
              </div>
              <h3 className="font-headline text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 mb-3 group-hover:text-secondary transition-colors duration-300">The Future of Remote Work and Cross-Border Contracts.</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed line-clamp-3">Understanding the tax implications and jurisdictional complexities when hiring global talent in a borderless workplace environment.</p>
            </Link>
            {/* Article 2 */}
            <Link to="/insights" className="group cursor-pointer hidden md:block">
              <div className="aspect-[4/3] mb-4 overflow-hidden bg-surface-container-low">
                <img alt="Legal News 2" className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMY5XVWWJd9nEzdDnbrbH7hQYGeiI4IYA4XYj84hIm4UBlrRPf5eNpCcDYHaiU2cg6mIHtaeksM6o4bw-fPVdJNlm6P_L_AKOEk8yA3CBsCUjTU0U3WjSd8fjFWcqCKBlsAc9n4d_o9Cv4Yixn7TWP3CEAkm-rSiU8qUaZRGt4Q7apyzKmvn85V3kkIq2SLEYz60lz6-BVHn7-j8C18jGDQlrQCbY_eCe9sMWKUYY3rGfcNTjCB0__CMJc9kaOjavxf_gup5zr-OJh" />
              </div>
              <div className="flex items-center gap-3 text-secondary text-[9px] sm:text-[10px] uppercase tracking-widest mb-3">
                <span>May 15, 2024</span><span className="w-1 h-1 bg-outline-variant rounded-full"></span><span>Real Estate</span>
              </div>
              <h3 className="font-headline text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 mb-3 group-hover:text-secondary transition-colors duration-300">Sustainability Regulations in Luxury Real Estate Development.</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed line-clamp-3">How new green building mandates are reshaping property acquisitions and development timelines in prime London locations.</p>
            </Link>
            {/* Article 3 */}
            <Link to="/insights" className="group cursor-pointer hidden lg:block">
              <div className="aspect-[4/3] mb-4 overflow-hidden bg-surface-container-low">
                <img alt="Legal News 3" className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2sQ2AO1sTPR-pDW5Da-rQZJOCIPnBGT4VmZIozhcpSePu1Wt7-QMeYMtr4aOmQIyRH1LPoKr3zi9NXBTcQIHM0-8rc7jZMHRvUCBhv_7Bz9yulT_lsNVz7BLkzcFZhOxymsVOJqPrcpmhEezsD85BtYR5ymL7FDMywvsPvpbBNplbB7JQSoiGZXPrOfCQKOW63VvRQq4qDKcW8tyuPN_foDHB3vhslfKPE402oQhsgmwF54J2SdrHb0Yl3DgHD49Yx1ibSNW0PtXO" />
              </div>
              <div className="flex items-center gap-3 text-secondary text-[9px] sm:text-[10px] uppercase tracking-widest mb-3">
                <span>May 12, 2024</span><span className="w-1 h-1 bg-outline-variant rounded-full"></span><span>Corporate Law</span>
              </div>
              <h3 className="font-headline text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 mb-3 group-hover:text-secondary transition-colors duration-300">M&A Trends: Navigating Regulatory Scrutiny in Tech Mergers.</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed line-clamp-3">A strategic guide for corporate leadership navigating the increasingly aggressive antitrust landscape in global technology acquisitions.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 sm:py-32 bg-primary dark:bg-slate-900 border-t border-outline-variant/10 transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 text-center bg-transparent">
          <h2 className="font-headline text-4xl sm:text-5xl md:text-6xl text-white dark:text-slate-100 mb-6 sm:mb-8 bg-transparent">Ready to Resolve Your Legal Matter?</h2>
          <p className="text-white/80 dark:text-slate-300 text-lg sm:text-xl md:text-2xl mb-10 sm:mb-12">Get a Free 15-20 Minute Consultation with our specialist solicitors.</p>
          <div className="inline-flex w-full sm:w-auto">
            <Link 
              to="/contact" 
              className="w-full sm:w-auto bg-secondary px-8 sm:px-12 py-5 sm:py-6 text-on-secondary font-bold tracking-[0.2em] uppercase hover:bg-secondary-fixed-dim transition-all shadow-xl dark:text-slate-900"
            >
              Claim Your Consultation
            </Link>
          </div>
          <p className="text-white/60 dark:text-slate-400 mt-10 sm:mt-12 font-label uppercase tracking-widest text-[10px] sm:text-xs">Confidentiality Guaranteed • Response within 24 Hours</p>
        </div>
      </section>
    </main>
  );
}
