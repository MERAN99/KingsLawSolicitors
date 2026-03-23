import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full mt-20 pt-20 pb-10 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 max-w-7xl mx-auto px-6 sm:px-8 border-t border-slate-200 dark:border-slate-800 pt-16">
        {/* Logo & Description */}
        <div className="sm:col-span-2 md:col-span-1">
          <Link to="/" className="text-2xl font-headline text-slate-900 dark:text-slate-100 mb-4 block">
            Kings Law Solicitors
          </Link>
          <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
            Providing distinguished legal counsel with integrity and excellence since 1994.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-amber-700 hover:scale-110 transition-transform">
              <span className="material-symbols-outlined">public</span>
            </a>
            <a href="#" className="text-amber-700 hover:scale-110 transition-transform">
              <span className="material-symbols-outlined">alternate_email</span>
            </a>
            <a href="#" className="text-amber-700 hover:scale-110 transition-transform">
              <span className="material-symbols-outlined">call</span>
            </a>
          </div>
        </div>

        {/* Practice Areas */}
        <div>
          <h5 className="font-headline font-bold text-slate-900 dark:text-slate-100 mb-6">Practice Areas</h5>
          <ul className="space-y-4">
            {['Immigration', 'Civil Litigation', 'Conveyancing', 'Employment Law'].map(item => (
              <li key={item}>
                <Link
                  to="/services"
                  className="text-slate-600 dark:text-slate-400 hover:text-amber-700 dark:hover:text-amber-500 hover:translate-x-1 transition-all duration-300 inline-block"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h5 className="font-headline font-bold text-slate-900 dark:text-slate-100 mb-6">Quick Links</h5>
          <ul className="space-y-4">
            {[
              { label: 'About Us', to: '/about' },
              { label: 'Services', to: '/services' },
              { label: 'Insights', to: '/insights' },
              { label: 'Privacy Policy', to: '#' },
            ].map(item => (
              <li key={item.label}>
                <Link
                  to={item.to}
                  className="text-slate-600 dark:text-slate-400 hover:text-amber-700 dark:hover:text-amber-500 hover:translate-x-1 transition-all duration-300 inline-block"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h5 className="font-headline font-bold text-slate-900 dark:text-slate-100 mb-6">Contact</h5>
          <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
            120 Chancery Lane,<br />London, WC2A 1PP
          </p>
          <p className="text-slate-900 dark:text-slate-100 font-bold text-sm">+44 (0) 20 7123 4567</p>
          <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">contact@kingslawsolicitors.co.uk</p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 mt-20 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-slate-500 text-xs">© 2024 Kings Law Solicitors. All rights reserved.</p>
        <div className="flex space-x-6 text-xs text-slate-500">
          <a href="#" className="hover:text-amber-700 transition-colors">Legal Notice</a>
          <a href="#" className="hover:text-amber-700 transition-colors">Cookie Policy</a>
          <a href="#" className="hover:text-amber-700 transition-colors">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}
