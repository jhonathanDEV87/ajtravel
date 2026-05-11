import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass } from 'lucide-react';
import { DestinationCard } from './DestinationCard';
import { LoadingGrid } from './SkeletonCard';
import { destinations, popularTags } from '../data/destinations';

interface DestinationsSectionProps {
  isLoading: boolean;
}

export function DestinationsSection({ isLoading }: DestinationsSectionProps) {
  const [activeTag, setActiveTag] = useState('All');

  const filtered = useMemo(() => {
    if (activeTag === 'All') return destinations;
    return destinations.filter(d => d.tags.some(t => t === activeTag));
  }, [activeTag]);

  return (
    <section id="destinations" className="bg-slate-surface py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 mb-3"
            >
              <div className="w-8 h-8 bg-coral/10 rounded-lg flex items-center justify-center">
                <Compass size={16} className="text-coral" />
              </div>
              <span className="text-coral font-sans font-semibold text-sm uppercase tracking-widest">
                Destinations
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-navy font-display font-bold text-4xl lg:text-5xl leading-tight"
            >
              Popular <em className="not-italic text-coral">places</em>
              <br />to discover
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-muted font-sans text-base leading-relaxed max-w-xs lg:text-right"
          >
            Each destination carefully selected for unforgettable experiences.
          </motion.p>
        </div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {popularTags.map(tag => (
            <motion.button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`px-5 py-2.5 rounded-xl text-sm font-sans font-semibold transition-all duration-200 ${
                activeTag === tag
                  ? 'bg-coral text-white shadow-coral'
                  : 'bg-white text-slate-muted hover:text-navy hover:bg-white border border-slate-200'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {tag}
            </motion.button>
          ))}
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          {isLoading ? (
            <LoadingGrid key="loading" />
          ) : (
            <motion.div
              key={activeTag}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((destination, i) => (
                <DestinationCard
                  key={destination.id}
                  destination={destination}
                  index={i}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Load more */}
        {!isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex justify-center mt-12"
          >
            <motion.button
              className="flex items-center gap-2 border-2 border-navy text-navy font-sans font-semibold px-8 py-3.5 rounded-xl hover:bg-navy hover:text-white transition-all duration-300"
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
            >
              <Compass size={16} />
              Explore All Destinations
            </motion.button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
