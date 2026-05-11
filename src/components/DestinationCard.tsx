import { memo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Star, Heart, ArrowRight } from 'lucide-react';
import { Destination } from '../types';

interface DestinationCardProps {
  destination: Destination;
  index: number;
}

export const DestinationCard = memo(function DestinationCard({ destination, index }: DestinationCardProps) {
  const navigate = useNavigate();

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-card cursor-pointer"
      whileHover={{ y: -6, boxShadow: '0 20px 60px rgba(30,41,59,0.16)' }}
      onClick={() => navigate(`/destination/${destination.slug}`)}
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden bg-slate-100">
        <motion.img
          src={destination.image}
          alt={`${destination.title}, ${destination.location}`}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          loading="lazy"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy/30 via-transparent to-transparent" />

        {/* Featured badge */}
        {destination.featured && (
          <div className="absolute top-3 left-3">
            <span className="bg-coral text-white text-[10px] font-sans font-semibold px-2.5 py-1 rounded-full uppercase tracking-wide">
              Popular
            </span>
          </div>
        )}

        {/* Wishlist */}
        <motion.button
          className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={event => event.stopPropagation()}
        >
          <Heart size={14} className="text-slate-muted" />
        </motion.button>

        {/* Location badge */}
        <div className="absolute bottom-3 left-3">
          <div className="flex items-center gap-1.5 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1.5">
            <MapPin size={11} className="text-coral flex-shrink-0" />
            <span className="text-navy text-xs font-sans font-semibold">
              {destination.location}, {destination.country}
            </span>
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-navy font-display font-semibold text-lg leading-tight">
            {destination.title}
          </h3>
          <div className="flex items-center gap-1 flex-shrink-0 mt-0.5">
            <Star size={13} className="text-amber-400 fill-amber-400" />
            <span className="text-navy font-sans font-semibold text-sm">{destination.rating}</span>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {destination.tags.map(tag => (
            <span
              key={tag}
              className="text-[10px] font-sans font-semibold text-slate-muted bg-slate-surface px-2 py-1 rounded-full uppercase tracking-wide"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <div>
            <p className="text-[10px] font-sans text-slate-muted uppercase tracking-wide font-medium">From</p>
            <p className="text-navy font-display font-bold text-xl">
              ${destination.price.toLocaleString()}
              <span className="text-slate-muted font-sans font-normal text-xs ml-1">/person</span>
            </p>
          </div>
          <motion.button
            className="flex items-center gap-1.5 text-coral text-xs font-sans font-semibold hover:gap-2.5 transition-all duration-200"
            whileHover={{ x: 2 }}
          >
            Explore <ArrowRight size={13} />
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
});
