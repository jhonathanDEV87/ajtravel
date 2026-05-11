import { useState, useCallback, memo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Calendar, Users, Loader2, CheckCircle } from 'lucide-react';
import { SearchCriteria, SearchState } from '../types';
import { destinations } from '../data/destinations';

interface SearchBarProps {
  onSearch: (criteria: SearchCriteria) => Promise<void>;
  searchState: SearchState;
}

const popularDestinations = ['Dubai, UAE', 'Paris, France', 'Bali, Indonesia', 'Santorini, Greece', 'Tokyo, Japan'];

export const SearchBar = memo(function SearchBar({ onSearch, searchState }: SearchBarProps) {
  const navigate = useNavigate();
  const today = new Date().toISOString().split('T')[0];
  const nextWeek = new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0];

  const [criteria, setCriteria] = useState<SearchCriteria>({
    destination: '',
    checkIn: today,
    checkOut: nextWeek,
    guests: 2,
  });
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleSearch = useCallback(async () => {
    if (!criteria.destination.trim()) return;

    await onSearch(criteria);

    const normalizedSearch = criteria.destination.toLowerCase().trim();
    const destinationMatch = destinations.find(dest =>
      dest.title.toLowerCase() === normalizedSearch ||
      dest.location.toLowerCase() === normalizedSearch ||
      `${dest.location.toLowerCase()}, ${dest.country.toLowerCase()}` === normalizedSearch ||
      dest.slug === normalizedSearch
    );

    const slug = destinationMatch
      ? destinationMatch.slug
      : criteria.destination
          .toLowerCase()
          .split(',')[0]
          .trim()
          .replace(/\s+/g, '-');

    navigate(`/destination/${slug}`);
  }, [criteria, onSearch, navigate]);

  const filteredSuggestions = popularDestinations.filter(d =>
    d.toLowerCase().includes(criteria.destination.toLowerCase()) && criteria.destination.length > 0
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full max-w-4xl"
    >
      <motion.div
        className="bg-white rounded-2xl shadow-glass border border-white/60 overflow-visible"
        whileHover={{ boxShadow: '0 20px 60px rgba(30,41,59,0.18)' }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex flex-col lg:flex-row">
          {/* Destination */}
          <div className="relative flex-1 border-b lg:border-b-0 lg:border-r border-slate-100">
            <div className="flex items-center gap-3 px-5 py-4">
              <div className="w-9 h-9 bg-coral/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin size={16} className="text-coral" />
              </div>
              <div className="flex-1 min-w-0">
                <label className="block text-[10px] font-sans font-semibold text-slate-muted uppercase tracking-widest mb-0.5">
                  Destination
                </label>
                <input
                  type="text"
                  placeholder="Where are you going?"
                  value={criteria.destination}
                  onChange={e => {
                    setCriteria(prev => ({ ...prev, destination: e.target.value }));
                    setShowSuggestions(true);
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
                  className="w-full text-navy font-sans font-medium text-sm placeholder:text-slate-300 bg-transparent outline-none"
                />
              </div>
            </div>

            {/* Suggestions Dropdown */}
            <AnimatePresence>
              {showSuggestions && filteredSuggestions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-card-hover border border-slate-100 z-50 overflow-hidden"
                >
                  {filteredSuggestions.map(dest => (
                    <button
                      key={dest}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-surface text-left transition-colors"
                      onMouseDown={() => {
                        setCriteria(prev => ({ ...prev, destination: dest }));
                        setShowSuggestions(false);
                      }}
                    >
                      <MapPin size={14} className="text-coral flex-shrink-0" />
                      <span className="text-navy font-sans text-sm font-medium">{dest}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Check-in */}
          <div className="flex-1 border-b lg:border-b-0 lg:border-r border-slate-100">
            <div className="flex items-center gap-3 px-5 py-4">
              <div className="w-9 h-9 bg-navy/5 rounded-xl flex items-center justify-center flex-shrink-0">
                <Calendar size={16} className="text-navy" />
              </div>
              <div className="flex-1 min-w-0">
                <label className="block text-[10px] font-sans font-semibold text-slate-muted uppercase tracking-widest mb-0.5">
                  Check In
                </label>
                <input
                  type="date"
                  value={criteria.checkIn}
                  min={today}
                  onChange={e => setCriteria(prev => ({ ...prev, checkIn: e.target.value }))}
                  className="w-full text-navy font-sans font-medium text-sm bg-transparent outline-none cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Check-out */}
          <div className="flex-1 border-b lg:border-b-0 lg:border-r border-slate-100">
            <div className="flex items-center gap-3 px-5 py-4">
              <div className="w-9 h-9 bg-navy/5 rounded-xl flex items-center justify-center flex-shrink-0">
                <Calendar size={16} className="text-navy" />
              </div>
              <div className="flex-1 min-w-0">
                <label className="block text-[10px] font-sans font-semibold text-slate-muted uppercase tracking-widest mb-0.5">
                  Check Out
                </label>
                <input
                  type="date"
                  value={criteria.checkOut}
                  min={criteria.checkIn}
                  onChange={e => setCriteria(prev => ({ ...prev, checkOut: e.target.value }))}
                  className="w-full text-navy font-sans font-medium text-sm bg-transparent outline-none cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Guests */}
          <div className="flex-1 border-b lg:border-b-0 lg:border-r border-slate-100">
            <div className="flex items-center gap-3 px-5 py-4">
              <div className="w-9 h-9 bg-navy/5 rounded-xl flex items-center justify-center flex-shrink-0">
                <Users size={16} className="text-navy" />
              </div>
              <div className="flex-1 min-w-0">
                <label className="block text-[10px] font-sans font-semibold text-slate-muted uppercase tracking-widest mb-0.5">
                  Guests
                </label>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCriteria(prev => ({ ...prev, guests: Math.max(1, prev.guests - 1) }))}
                    className="w-5 h-5 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-navy font-bold text-xs transition-colors"
                  >−</button>
                  <span className="text-navy font-sans font-semibold text-sm w-6 text-center">
                    {criteria.guests}
                  </span>
                  <button
                    onClick={() => setCriteria(prev => ({ ...prev, guests: Math.min(12, prev.guests + 1) }))}
                    className="w-5 h-5 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-navy font-bold text-xs transition-colors"
                  >+</button>
                </div>
              </div>
            </div>
          </div>

          {/* Search Button */}
          <div className="p-3 flex items-center">
            <motion.button
              onClick={handleSearch}
              disabled={searchState.isLoading || !criteria.destination.trim()}
              className={`flex items-center gap-2.5 px-7 py-4 rounded-xl font-sans font-semibold text-sm text-white transition-all duration-300 w-full lg:w-auto justify-center ${
                searchState.isLoading
                  ? 'bg-coral/70 cursor-wait'
                  : !criteria.destination.trim()
                  ? 'bg-slate-300 cursor-not-allowed'
                  : 'bg-coral hover:bg-coral-light shadow-coral cursor-pointer'
              }`}
              whileHover={criteria.destination.trim() && !searchState.isLoading ? { scale: 1.02, y: -1 } : {}}
              whileTap={criteria.destination.trim() && !searchState.isLoading ? { scale: 0.97 } : {}}
            >
              <AnimatePresence mode="wait">
                {searchState.isLoading ? (
                  <motion.div key="loading" initial={{ opacity: 0, rotate: -90 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0 }}>
                    <Loader2 size={16} className="animate-spin" />
                  </motion.div>
                ) : searchState.hasResults ? (
                  <motion.div key="done" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
                    <CheckCircle size={16} />
                  </motion.div>
                ) : (
                  <motion.div key="search" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <Search size={16} />
                  </motion.div>
                )}
              </AnimatePresence>
              <span>
                {searchState.isLoading ? 'Searching...' : searchState.hasResults ? 'Found!' : 'Search'}
              </span>
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
});
