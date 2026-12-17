import { CONTACT, NAV_LINKS, PROFILE } from '../data/portfolioData';

const Footer = ({ onOpenResume }) => {
  return (
    <footer className="bg-[#050505] text-white py-14 px-5 sm:px-8 md:px-12 border-t border-slate-900 relative z-10 no-print">
      <div className="max-w-7xl mx-auto flex flex-col space-y-10">
        {/* Top Row: Brand & Navigation */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-10 border-b border-slate-800/80">
          <div className="space-y-2">
            <div className="text-xl sm:text-2xl font-black tracking-tight flex items-center gap-2.5 text-white">
              <span className="w-7 h-7 rounded-md bg-gradient-to-br from-blue-600 to-sky-400 text-white font-mono text-[11px] font-bold flex items-center justify-center">
                {PROFILE.initials}
              </span>
              <span>
                SAI <span className="text-sky-400">YASWANTH</span>
              </span>
            </div>
            <p className="text-xs font-mono text-slate-400 tracking-wider uppercase">
              {PROFILE.subtitle}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 sm:gap-7 text-xs font-mono uppercase tracking-widest text-slate-300">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-sky-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenResume}
              className="text-sky-400 hover:text-sky-300 transition-colors uppercase cursor-pointer"
            >
              Resume
            </button>
          </nav>
        </div>

        {/* Middle Row: Verified Contact & Locations */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 text-xs font-mono text-slate-400">
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={CONTACT.gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-400 transition-colors"
            >
              {CONTACT.email}
            </a>
            <a href={CONTACT.phoneHref} className="hover:text-sky-400 transition-colors">
              {CONTACT.phone}
            </a>
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-400 transition-colors uppercase tracking-wider"
            >
              LinkedIn &rarr;
            </a>
            <a
              href={CONTACT.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-400 transition-colors uppercase tracking-wider"
            >
              GitHub &rarr;
            </a>
          </div>

          <div className="text-slate-500 uppercase tracking-wider">
            Home: {PROFILE.homeLocation} &bull; MBU, Tirupati
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-6 border-t border-slate-900 text-[11px] font-mono text-slate-500 uppercase tracking-widest">
          <p>&copy; {new Date().getFullYear()} {PROFILE.name}. All Rights Reserved.</p>
          <p className="text-sky-400/80">Mechanical Engineering Portfolio &bull; Batch of {PROFILE.expectedGraduation}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
