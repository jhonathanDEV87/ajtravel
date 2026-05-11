import { motion } from 'framer-motion';
import { SearchBar } from './SearchBar';
import { SearchResults } from './SearchResults';
import { HeroStats } from './HeroStats';
import { useSearch } from '../hooks/useSearch';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function Hero() {
  const { searchState, performSearch, resetSearch } = useSearch();

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden bg-navy">
      {/* Ambient background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient mesh */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-coral/20 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 -right-32 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-coral/10 rounded-full blur-[80px]" />
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            {/* Eyebrow */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.1}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6"
            >
              <span className="w-2 h-2 bg-coral rounded-full animate-pulse" />
              <span className="text-white/80 font-sans text-xs font-medium tracking-wide">
                Curated Travel Experiences
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.2}
              className="font-display text-5xl lg:text-6xl xl:text-7xl text-white leading-[1.05] tracking-tight mb-4"
            >
              Life is short,
              <br />
              <em className="text-coral not-italic">Explore</em> more
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.3}
              className="text-white/60 font-sans font-light text-lg leading-relaxed max-w-md mb-8"
            >
              Discover handpicked destinations crafted for those who seek the extraordinary.
              Every journey begins with a single search.
            </motion.p>

            {/* Search Bar */}
            <SearchBar onSearch={performSearch} searchState={searchState} />

            {/* Search Results */}
            <SearchResults searchState={searchState} onClose={resetSearch} />

            {/* Stats */}
            <HeroStats />
          </div>

          {/* Right — Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 60, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:block"
          >
            {/* Main image */}
            <div className="relative rounded-3xl overflow-hidden h-[560px] shadow-[0_40px_80px_rgba(0,0,0,0.4)]">
              <img
                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1000&q=85"
                alt="Traveler exploring the world"
                className="w-full h-full object-cover"
              />
              {/* Color tint overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-coral/20 via-transparent to-navy/40" />
            </div>

            {/* Floating card 1 - popular destination */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-12 bottom-24 bg-white rounded-2xl p-4 shadow-card-hover w-48"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0">
                  <img
                    src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=80&q=80"
                    alt="Dubai"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-navy font-display font-semibold text-sm leading-none">Dubai</p>
                  <p className="text-slate-muted font-sans text-xs mt-0.5">From $1,299</p>
                </div>
              </div>
              <div className="flex items-center gap-1 mt-2 pt-2 border-t border-slate-100">
                <span className="text-amber-400 text-xs">★★★★★</span>
                <span className="text-slate-muted text-[10px] font-sans">4.9 (2.8k)</span>
              </div>
            </motion.div>

            {/* Floating card 2 - booking badge */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -right-8 top-24 bg-navy/90 backdrop-blur-sm rounded-2xl p-4 shadow-glass border border-white/10"
            >
              <div className="text-center">
                <p className="text-white/60 font-sans text-[10px] uppercase tracking-widest font-medium">Bookings today</p>
                <p className="text-white font-display font-bold text-3xl mt-1">147</p>
                <div className="flex items-center justify-center gap-1 mt-2">
                  <div className="flex -space-x-1">
                    {['FF6B35', '1E7BFF', '10B981'].map(color => (
                      <div
                        key={color}
                        className="w-5 h-5 rounded-full border-2 border-navy/90"
                        style={{ backgroundColor: `#${color}` }}
                      />
                    ))}
                  </div>
                  <span className="text-white/60 font-sans text-[10px] ml-1">+144</span>
                </div>
              </div>
            </motion.div>

            {/* Decorative dot grid */}
            <div
              className="absolute -bottom-6 -right-6 w-32 h-32 opacity-30"
              style={{
                backgroundImage: 'radial-gradient(circle, #FF6B35 1.5px, transparent 1.5px)',
                backgroundSize: '12px 12px',
              }}
            />
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 40C240 80 480 0 720 40C960 80 1200 0 1440 40V80H0V40Z" fill="#F1F5F9" />
        </svg>
      </div>
    </section>
  );
}
