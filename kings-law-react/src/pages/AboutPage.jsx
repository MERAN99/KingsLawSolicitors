import { Link } from 'react-router-dom';

export default function AboutPage() {
  return (
    <main className="pt-24 sm:pt-32">
      {/* Hero Section: Our Firm */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-center">
          <div className="lg:col-span-7">
            <span className="text-secondary font-label text-xs sm:text-sm tracking-[0.2em] uppercase mb-6 block">Established Heritage</span>
            <h1 className="font-headline text-5xl sm:text-6xl md:text-8xl text-primary leading-tight mb-6 sm:mb-8 tracking-tighter">Our Firm</h1>
            <div className="space-y-6 max-w-2xl">
              <p className="text-lg sm:text-xl text-on-surface-variant font-light leading-relaxed">
                Kings Law Solicitors represents a standard of legal excellence refined through decades of service within the UK's most complex legal landscapes.
              </p>
              <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
                Founded on the principles of absolute integrity and intellectual rigor, our firm has evolved into a premier destination for corporate entities and private clients who demand more than just representation—they require strategic partnership.
              </p>
            </div>
          </div>
          
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            <div className="aspect-[4/5] bg-surface-container-high overflow-hidden">
              <img 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" 
                alt="Stately architecture of a historic London legal building" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuACaHHTvC5F-M4aLLzrBKDRg6nys6K98cA7ro48IiiG46dok7SWWwZXNBNMjPxet13Aqc0nfDcK_YVRlbKY0cg7eTl5ieAfWSoIPj2H_LU7pTCNc1F0w48UiD_KBY7m2mfIh85AOW1eIp_KKLWzIvEi2MXHtyjf_lxM_Wxc4bQWGxmq9z4DnNoMgC-awjTqQM45yMwViRFNzu1ZM4NdMcq5zl20njrso4in0UzoUn8vmTqaC-05gR2Y08wdV1SBCydjAv9UUtfI6TVx"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 sm:-bottom-8 sm:-left-8 bg-primary-container p-6 sm:p-10 text-on-primary hidden md:block">
              <p className="font-headline text-3xl sm:text-4xl mb-2">25+</p>
              <p className="text-[10px] sm:text-xs tracking-widest uppercase opacity-70">Years of Excellence</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission: Asymmetric Bento Layout */}
      <section className="bg-surface-container-low py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 sm:mb-20 gap-8">
            <div className="max-w-2xl">
              <span className="text-secondary font-label text-xs sm:text-sm tracking-[0.2em] uppercase mb-4 block">Our Ethos</span>
              <h2 className="font-headline text-4xl sm:text-5xl text-primary leading-tight">Fairness, Trust, and Client Success.</h2>
            </div>
            <div className="w-24 h-[1px] bg-outline-variant mb-4 hidden md:block"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-outline-variant/10">
            <div className="bg-surface-container-lowest p-8 sm:p-12 flex flex-col justify-between min-h-[280px] sm:min-h-[320px]">
              <span className="material-symbols-outlined text-secondary text-4xl mb-6">balance</span>
              <div>
                <h3 className="font-headline text-xl sm:text-2xl mb-4 text-primary">Unwavering Fairness</h3>
                <p className="text-on-surface-variant leading-relaxed text-sm sm:text-base">Equity is the cornerstone of our practice. We navigate legal complexities with a commitment to justice that transcends the courtroom.</p>
              </div>
            </div>
            
            <div className="bg-primary text-on-primary p-8 sm:p-12 flex flex-col justify-between min-h-[280px] sm:min-h-[320px]">
              <span className="material-symbols-outlined text-secondary-fixed-dim text-4xl mb-6">verified_user</span>
              <div>
                <h3 className="font-headline text-xl sm:text-2xl mb-4">Secured Trust</h3>
                <p className="opacity-80 leading-relaxed text-sm sm:text-base">Confidentiality and reliability are not merely policies; they are the sacred bonds we share with every client we represent.</p>
              </div>
            </div>
            
            <div className="bg-surface-container-lowest p-8 sm:p-12 flex flex-col justify-between min-h-[280px] sm:min-h-[320px]">
              <span className="material-symbols-outlined text-secondary text-4xl mb-6">trending_up</span>
              <div>
                <h3 className="font-headline text-xl sm:text-2xl mb-4 text-primary">Measured Success</h3>
                <p className="text-on-surface-variant leading-relaxed text-sm sm:text-base">We define our triumph by the results achieved for our clients. Every strategy is data-driven and outcome-focused.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 sm:py-32 max-w-7xl mx-auto px-6 sm:px-8">
        <div className="text-center mb-16 sm:mb-24">
          <span className="text-secondary font-label text-xs sm:text-sm tracking-[0.2em] uppercase mb-4 block">Leadership</span>
          <h2 className="font-headline text-4xl sm:text-5xl text-primary">The Legal Minds</h2>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 sm:gap-y-16">
          {/* Member 1 */}
          <div className="group">
            <div className="aspect-[3/4] bg-surface-container mb-6 overflow-hidden relative">
              <img 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
                alt="Partner Alistair Kings" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8vBgfd02hrCAA6XarYUeG5eXKZB6eVyJIrrxitIw8fzStMq_0HOMxccnwEREGMPh8coCdvexYrxT7PhmOhsqKMBXCPgB_2ZVDYpv7hOLMGI9nMHFNpWC8cGzDvaK11n63uQj2zcfVJrx7QnzF3fK9WPjnsCBMnAjob3JBUIxvEa-2inbHWVpbgumm5hN59wHyO8pgyVyVktA0HqBcjrkVSQzx6_C52-NcoGCMRDwJOSGnvZRGSBQaTrDSUk62_KosZNBA6OAhhfXH"
              />
            </div>
            <h4 className="font-headline text-lg sm:text-xl text-primary mb-1">Alistair Kings</h4>
            <p className="text-secondary font-label text-[10px] sm:text-xs uppercase tracking-widest mb-3 sm:mb-4">Senior Partner</p>
            <p className="text-sm text-on-surface-variant leading-relaxed pr-4">Specializing in High-Stakes Corporate Litigation and International Arbitration.</p>
          </div>
          
          {/* Member 2 */}
          <div className="group">
            <div className="aspect-[3/4] bg-surface-container mb-6 overflow-hidden relative">
              <img 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
                alt="Lead Solicitor Eleanor Vance" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2H1HpYO61MmhFXyi8Pjbirb7dTifknQfU9_xku4fL-GsdDLgRa1crWab6eMGHWt0sj2dgRXUq2qDt1DVtqFy-sxQkc-o757XSxt9_87MEZcKEnFZHWvGtyA1FIiukO84cz-tqw8Wc4ISxOLF6Fb7WjtuywIZOQbgQsTc3g8pA5p5guEgeefHxhFRsP7eu0sHrq3Z-VV08tikW3d9Go7ZzmIRad5zjPZViIQqeXbtmklCdCYc7B_4CfkGPUL1aRuw_mIWv9yIi7XrS"
              />
            </div>
            <h4 className="font-headline text-lg sm:text-xl text-primary mb-1">Eleanor Vance</h4>
            <p className="text-secondary font-label text-[10px] sm:text-xs uppercase tracking-widest mb-3 sm:mb-4">Lead Solicitor</p>
            <p className="text-sm text-on-surface-variant leading-relaxed pr-4">Expertise in Family Law and Private Wealth Management for high-net-worth individuals.</p>
          </div>
          
          {/* Member 3 */}
          <div className="group">
            <div className="aspect-[3/4] bg-surface-container mb-6 overflow-hidden relative">
              <img 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
                alt="Real Estate Head Julian Thorne" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBi1e3VyssH80xY3rOU6q3ulWXfj3fNA-yj47QG2k0h9Ef0N_KWqEsf2O3n6Kluajd6kQk2DmTEJVHXbvEWkWNWnGDot-Yk8LjgyZOEJbsHBx3WQ6hCXepiCQ2fYEBwC02b-UQMDtU7-v6qHlLJxJsNdhoqjOOrJY9yIxK8X1N4Az49-yU9irBPBBmv23Yw73Ae2ihWiANOKo3IZENSwb9C6YlQNZZ2WrtvtGRiuCxV9HgfrOIC0D7n7dAlzxMGxdz2M_ec8_Qt_myP"
              />
            </div>
            <h4 className="font-headline text-lg sm:text-xl text-primary mb-1">Julian Thorne</h4>
            <p className="text-secondary font-label text-[10px] sm:text-xs uppercase tracking-widest mb-3 sm:mb-4">Head of Real Estate</p>
            <p className="text-sm text-on-surface-variant leading-relaxed pr-4">Directing commercial property acquisitions and large-scale development projects.</p>
          </div>
          
          {/* Member 4 */}
          <div className="group">
            <div className="aspect-[3/4] bg-surface-container mb-6 overflow-hidden relative">
              <img 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
                alt="Employment Counsel Sienna Blake" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDG7YCNbY8Qsfjs7BCgVK00NDhGF6_nAsFUgy9-1bgfNhVAI2olgKbRantNE-1DABpnOWO-md5SjN1UJS197ubyoGFFlmxrqRF853I9R8XR4yRYauj3NgrtxzOtY6JRGfmjAukLE0k_3vxWA9vUxZhcMKGCHPhzvQy_b5s6gZ7ffSfQX-HsHRgqovftxvIeg1DVZI1vGo68YgJarWbuw5XaMrfmILr_654l17qg-F_VwzkS2mt54xEubemXmCyeveSzuUrpy6OpKi2N"
              />
            </div>
            <h4 className="font-headline text-lg sm:text-xl text-primary mb-1">Sienna Blake</h4>
            <p className="text-secondary font-label text-[10px] sm:text-xs uppercase tracking-widest mb-3 sm:mb-4">Employment Counsel</p>
            <p className="text-sm text-on-surface-variant leading-relaxed pr-4">Advocating for corporate compliance and complex labor relationship management.</p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-24 sm:mb-32">
        <div className="bg-primary dark:bg-slate-900 p-12 sm:p-16 md:p-24 relative overflow-hidden transition-colors duration-300">
          {/* Decorative background elements */}
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none hidden md:block">
            <svg className="w-full h-full fill-white" viewBox="0 0 100 100">
              <path d="M0,0 L100,0 L100,100 Z"></path>
            </svg>
          </div>
          <div className="relative z-10 max-w-2xl">
            <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl text-white dark:text-slate-100 mb-8 leading-tight">Ready to discuss your legal strategy with our partners?</h2>
            <div className="flex flex-col sm:flex-row gap-6">
              <Link to="/contact" className="bg-white dark:bg-slate-800 text-primary dark:text-slate-100 text-center px-8 sm:px-10 py-4 font-medium hover:bg-secondary-fixed dark:hover:bg-amber-900 transition-colors">
                Request a Call
              </Link>
              <Link to="/services" className="text-secondary-fixed-dim border-b border-secondary-fixed-dim pb-1 hover:text-white transition-colors flex items-center justify-center sm:justify-start gap-2 max-w-max mx-auto sm:mx-0">
                View Our Services <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
