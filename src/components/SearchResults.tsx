import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Calendar, Users, ArrowRight } from 'lucide-react';
import { SearchState } from '../types';

interface SearchResultsProps {
  searchState: SearchState;
  onClose: () => void;
}

export function SearchResults({ searchState, onClose }: SearchResultsProps) {
  const { hasResults, criteria, resultCount } = searchState;

  return (
    <AnimatePresence>
      {hasResults && criteria && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-4xl mt-4"
        >
          <div className="bg-navy rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            {/* Icon */}
            <div className="w-11 h-11 bg-coral rounded-xl flex items-center justify-center flex-shrink-0">
              <MapPin size={18} className="text-white" />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className="text-white font-sans font-semibold text-sm mb-1">
                🎉 {resultCount} packages found for <span className="text-coral">{criteria.destination}</span>
              </p>
              <div className="flex flex-wrap gap-3 text-white/60 text-xs font-sans">
                <span className="flex items-center gap-1">
                  <Calendar size={11} /> {criteria.checkIn} → {criteria.checkOut}
                </span>
                <span className="flex items-center gap-1">
                  <Users size={11} /> {criteria.guests} {criteria.guests === 1 ? 'guest' : 'guests'}
                </span>
              </div>
            </div>

            {/* CTA */}
            <div className="flex items-center gap-3 flex-shrink-0">
              <motion.button
                className="flex items-center gap-2 bg-coral hover:bg-coral-light text-white text-xs font-sans font-semibold px-4 py-2.5 rounded-xl transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                View Results <ArrowRight size={13} />
              </motion.button>
              <button
                onClick={onClose}
                className="w-8 h-8 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center text-white/60 hover:text-white transition-colors"
              >
                <X size={14} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
