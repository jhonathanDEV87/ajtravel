import { motion } from 'framer-motion';
import { Instagram, Twitter, Facebook, Youtube, MapPin, Mail, Phone } from 'lucide-react';

const footerLinks = {
  Company: ['About Us', 'Careers', 'Press', 'Blog'],
  Destinations: ['Europe', 'Asia', 'Americas', 'Middle East'],
  Support: ['Help Center', 'Contact Us', 'Cancellations', 'Safety'],
};

const socials = [
  { icon: Instagram, label: 'Instagram' },
  { icon: Twitter, label: 'Twitter' },
  { icon: Facebook, label: 'Facebook' },
  { icon: Youtube, label: 'YouTube' },
];

export function Footer() {
  return (
    <footer id="blog" className="bg-navy-dark bg-[#0F1A2E] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-coral rounded-xl flex items-center justify-center">
                <span className="text-white font-display font-bold">PJ</span>
              </div>
              <span className="text-white font-display font-bold text-xl">PJ Travel</span>
            </div>
            <p className="text-white/50 font-sans text-sm leading-relaxed mb-6 max-w-xs">
              Crafting extraordinary journeys for the modern explorer. Every trip is a story worth telling.
            </p>
            <div className="flex gap-2">
              {socials.map(({ icon: Icon, label }) => (
                <motion.button
                  key={label}
                  className="w-9 h-9 bg-white/10 hover:bg-coral rounded-xl flex items-center justify-center text-white/60 hover:text-white transition-all duration-200"
                  whileHover={{ scale: 1.1, y: -1 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={label}
                >
                  <Icon size={15} />
                </motion.button>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-white font-sans font-semibold text-sm uppercase tracking-widest mb-4">
                {section}
              </h4>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link}>
                    <button className="text-white/50 hover:text-white font-sans text-sm transition-colors duration-200">
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact row */}
        <div className="flex flex-wrap gap-6 py-6 border-t border-white/10 border-b border-white/10 mb-6">
          {[
            { icon: MapPin, text: 'Lima, Peru' },
            { icon: Mail, text: 'hello@pjtravel.com' },
            { icon: Phone, text: '+51 987 654 321' },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-2 text-white/50 font-sans text-sm">
              <Icon size={14} className="text-coral" />
              {text}
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-white/30 font-sans text-xs">
            © {new Date().getFullYear()} PJ Travel. All rights reserved.
          </p>
          <div className="flex gap-5">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(item => (
              <button key={item} className="text-white/30 hover:text-white/60 font-sans text-xs transition-colors">
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
      {/* Creado y distribuido por Aj.geo */}
      <div className="mt-10 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-[11px] text-white/20 uppercase tracking-widest">
          All rights reserved — PJ Travel Group
        </div>

        <a
          href="https://ajgeo.netlify.app/"
          target="_blank"
          className="group flex items-center gap-3 bg-white/[0.03] hover:bg-white/[0.06] border border-white/5 px-4 py-1.5 rounded-full transition-all"
        >
          <span className="text-[10px] text-white/30 uppercase tracking-wider">Distributed by</span>
          <span className="text-xs font-bold text-white/60 group-hover:text-white transition-colors">Aj.geo</span>
        </a>
      </div>
    </footer>
  );
}
