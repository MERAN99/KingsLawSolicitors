export default function ContactPage() {
  return (
    <main className="pt-24 sm:pt-32">
      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-16 sm:mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-end">
          <div className="lg:col-span-8">
            <span className="text-secondary font-label uppercase tracking-widest text-[10px] sm:text-xs mb-3 sm:mb-4 block">Get in Touch</span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-headline tracking-tight text-primary leading-tight">
              Expert counsel, <br className="hidden sm:block"/>wherever you are.
            </h1>
          </div>
          <div className="lg:col-span-4 pb-2">
            <p className="text-on-surface-variant text-base sm:text-lg leading-relaxed border-l-[3px] border-secondary pl-5 sm:pl-6 font-light">
              We provide discreet, high-level legal representation for corporate and private clients globally.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="max-w-7xl mx-auto px-0 sm:px-8 mb-20 sm:mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 shadow-sm rounded-none sm:rounded-tl-2xl sm:rounded-bl-2xl overflow-hidden">
          
          {/* Left: Contact Form Container */}
          <div className="bg-primary-container p-8 sm:p-12 md:p-20 text-on-primary">
            <div className="max-w-md mx-auto lg:mx-0">
              <h2 className="text-2xl sm:text-3xl font-headline mb-8 text-on-primary">Send an Inquiry</h2>
              
              <form className="space-y-8 sm:space-y-10" onSubmit={(e) => e.preventDefault()}>
                <div className="group relative">
                  <label className="block text-[10px] sm:text-xs uppercase tracking-widest text-on-primary-container mb-2 group-focus-within:text-secondary-fixed-dim transition-colors font-medium">Full Name</label>
                  <input 
                    type="text"
                    required
                    placeholder="Johnathan Doe" 
                    className="w-full bg-transparent border-0 border-b border-outline-variant/30 focus:ring-0 focus:border-secondary transition-all py-2 sm:py-3 px-0 placeholder:text-on-primary-container/40 text-white outline-none"
                  />
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10">
                  <div className="group relative">
                    <label className="block text-[10px] sm:text-xs uppercase tracking-widest text-on-primary-container mb-2 group-focus-within:text-secondary-fixed-dim transition-colors font-medium">Email Address</label>
                    <input 
                      type="email"
                      required
                      placeholder="email@kingslaw.com" 
                      className="w-full bg-transparent border-0 border-b border-outline-variant/30 focus:ring-0 focus:border-secondary transition-all py-2 sm:py-3 px-0 placeholder:text-on-primary-container/40 text-white outline-none" 
                    />
                  </div>
                  <div className="group relative">
                    <label className="block text-[10px] sm:text-xs uppercase tracking-widest text-on-primary-container mb-2 group-focus-within:text-secondary-fixed-dim transition-colors font-medium">Phone Number</label>
                    <input 
                      type="tel"
                      placeholder="+44 20 7946 0000" 
                      className="w-full bg-transparent border-0 border-b border-outline-variant/30 focus:ring-0 focus:border-secondary transition-all py-2 sm:py-3 px-0 placeholder:text-on-primary-container/40 text-white outline-none" 
                    />
                  </div>
                </div>
                
                <div className="group relative">
                  <label className="block text-[10px] sm:text-xs uppercase tracking-widest text-on-primary-container mb-2 group-focus-within:text-secondary-fixed-dim transition-colors font-medium">Service Interest</label>
                  <select className="w-full bg-transparent border-0 border-b border-outline-variant/30 focus:ring-0 focus:border-secondary transition-all py-2 sm:py-3 px-0 appearance-none text-white outline-none">
                    <option className="bg-primary-container text-white">Corporate Law</option>
                    <option className="bg-primary-container text-white">Family Law</option>
                    <option className="bg-primary-container text-white">Real Estate</option>
                    <option className="bg-primary-container text-white">Litigation</option>
                    <option className="bg-primary-container text-white">Employment</option>
                  </select>
                </div>
                
                <div className="group relative">
                  <label className="block text-[10px] sm:text-xs uppercase tracking-widest text-on-primary-container mb-2 group-focus-within:text-secondary-fixed-dim transition-colors font-medium">Your Message</label>
                  <textarea 
                    rows="4"
                    required
                    placeholder="Briefly describe your legal requirements..." 
                    className="w-full bg-transparent border-0 border-b border-outline-variant/30 focus:ring-0 focus:border-secondary transition-all py-2 sm:py-3 px-0 placeholder:text-on-primary-container/40 resize-none text-white outline-none" 
                  ></textarea>
                </div>
                
                <button 
                  type="submit" 
                  className="w-full bg-secondary-fixed-dim text-on-secondary-fixed font-semibold py-4 sm:py-5 flex items-center justify-center gap-3 hover:bg-secondary transition-all duration-300"
                >
                  Submit Inquiry
                  <span className="material-symbols-outlined text-lg">arrow_forward</span>
                </button>
              </form>
            </div>
          </div>

          {/* Right: Information & Map */}
          <div className="bg-surface-container-lowest dark:bg-slate-900 p-8 sm:p-12 md:p-20 lg:border-l border-outline-variant/20 flex flex-col justify-between">
            <div>
              <div className="mb-12 sm:mb-16">
                <h2 className="text-2xl sm:text-3xl font-headline mb-8 sm:mb-10 text-primary">Office Information</h2>
                
                <div className="space-y-8 sm:space-y-12">
                  <div className="flex items-start gap-5 sm:gap-6">
                    <span className="material-symbols-outlined text-secondary text-2xl sm:text-3xl flex-shrink-0">location_on</span>
                    <div>
                      <h4 className="font-bold text-primary mb-1 text-sm sm:text-base">London Headquarters</h4>
                      <p className="text-on-surface-variant leading-relaxed text-sm sm:text-base">
                        42 Chancery Lane, Holborn<br/>
                        London, WC2A 1JP<br/>
                        United Kingdom
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-5 sm:gap-6">
                    <span className="material-symbols-outlined text-secondary text-2xl sm:text-3xl flex-shrink-0">call</span>
                    <div>
                      <h4 className="font-bold text-primary mb-1 text-sm sm:text-base">Direct Contact</h4>
                      <p className="text-on-surface-variant leading-relaxed text-sm sm:text-base">
                        General Enquiries: +44 20 7123 4567<br/>
                        Private Wealth: +44 20 7123 4568
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-5 sm:gap-6">
                    <span className="material-symbols-outlined text-secondary text-2xl sm:text-3xl flex-shrink-0">mail</span>
                    <div>
                      <h4 className="font-bold text-primary mb-1 text-sm sm:text-base">Electronic Mail</h4>
                      <p className="text-on-surface-variant leading-relaxed text-sm sm:text-base">
                        consult@kingslaw.com<br/>
                        media@kingslaw.com
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Highlight Callout */}
              <div className="bg-surface-container-low border-l-4 border-secondary p-6 sm:p-8 mb-10 sm:mb-12">
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <span className="material-symbols-outlined text-secondary font-bold text-lg sm:text-xl">event_available</span>
                  <h3 className="font-label uppercase tracking-widest text-[10px] sm:text-xs font-bold text-secondary">Lead Update</h3>
                </div>
                <h4 className="text-lg sm:text-xl font-headline text-primary mb-2">Free Consultation Availability</h4>
                <p className="text-on-surface-variant text-xs sm:text-sm font-light">We currently have openings for new pro-bono and corporate consultations within the next 48 hours. Secure your slot via the form.</p>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="relative w-full h-48 sm:h-64 border border-outline-variant/20 grayscale hover:grayscale-0 transition-all duration-700 overflow-hidden group">
              <img 
                alt="Map of London Chancery Lane" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzlRMl8qZwhdCaH6UydfQ8ENaupQLEwNgQrMTmTHXvhErFel0nQeEXqrQM6qhyLRpp2igg6yuAHJfGKxbHCzQbPW5ZLS_rv4jLhgZOfbvPUmASQTp95HMO_nb3QTgxZeD9_nt6vhVVUNvtF5K6S4OGAkGPnIKodoMWjW4BmwkcIzqvCFspMui10Zz28vlVsmKPvCtDyURliPU2fbwJVk7EMGQHuFqsGr0eS6Mhc2FXwOmKyo0CgxvK-lLIrmF4i2K25QqpON9Sc-Z1"
              />
              <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors"></div>
              <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 bg-surface-container-lowest px-3 py-1.5 sm:px-4 sm:py-2 text-[10px] sm:text-xs font-bold uppercase tracking-widest shadow-lg text-primary">
                Locate via Maps
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Practice Areas */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 py-16 sm:py-24 border-t border-outline-variant/20">
        <h3 className="text-center font-label uppercase tracking-widest text-[10px] sm:text-xs text-secondary mb-10 sm:mb-12">Practice Specializations</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 sm:gap-8">
          
          <div className="flex flex-col items-center gap-3 sm:gap-4 group cursor-pointer">
            <span className="material-symbols-outlined text-outline group-hover:text-secondary transition-colors text-3xl sm:text-4xl">business_center</span>
            <span className="text-[9px] sm:text-[10px] uppercase tracking-widest font-bold text-on-surface-variant group-hover:text-primary transition-colors text-center">Corporate</span>
          </div>
          <div className="flex flex-col items-center gap-3 sm:gap-4 group cursor-pointer">
            <span className="material-symbols-outlined text-outline group-hover:text-secondary transition-colors text-3xl sm:text-4xl">family_restroom</span>
            <span className="text-[9px] sm:text-[10px] uppercase tracking-widest font-bold text-on-surface-variant group-hover:text-primary transition-colors text-center">Family</span>
          </div>
          <div className="flex flex-col items-center gap-3 sm:gap-4 group cursor-pointer">
            <span className="material-symbols-outlined text-outline group-hover:text-secondary transition-colors text-3xl sm:text-4xl">domain</span>
            <span className="text-[9px] sm:text-[10px] uppercase tracking-widest font-bold text-on-surface-variant group-hover:text-primary transition-colors text-center">Real Estate</span>
          </div>
          <div className="flex flex-col items-center gap-3 sm:gap-4 group cursor-pointer">
            <span className="material-symbols-outlined text-outline group-hover:text-secondary transition-colors text-3xl sm:text-4xl">gavel</span>
            <span className="text-[9px] sm:text-[10px] uppercase tracking-widest font-bold text-on-surface-variant group-hover:text-primary transition-colors text-center">Litigation</span>
          </div>
          <div className="flex flex-col items-center gap-3 sm:gap-4 group cursor-pointer">
            <span className="material-symbols-outlined text-outline group-hover:text-secondary transition-colors text-3xl sm:text-4xl">work</span>
            <span className="text-[9px] sm:text-[10px] uppercase tracking-widest font-bold text-on-surface-variant group-hover:text-primary transition-colors text-center">Employment</span>
          </div>
          
        </div>
      </section>
    </main>
  );
}
