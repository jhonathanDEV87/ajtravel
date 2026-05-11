import { motion } from 'framer-motion';

const stats = [
  { value: '50K+', label: 'Happy Travelers' },
  { value: '120+', label: 'Destinations' },
  { value: '4.9★', label: 'Average Rating' },
];

export function HeroStats() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-wrap gap-6 mt-8"
    >
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9 + i * 0.1, duration: 0.4 }}
          className="flex flex-col"
        >
          <span className="text-white font-display font-bold text-2xl leading-none">{stat.value}</span>
          <span className="text-white/60 font-sans text-xs mt-0.5">{stat.label}</span>
        </motion.div>
      ))}
    </motion.div>
  );
}
