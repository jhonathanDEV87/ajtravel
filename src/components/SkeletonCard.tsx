import { motion } from 'framer-motion';

export function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-card">
      <div className="h-52 bg-gradient-to-r from-slate-100 via-slate-200 to-slate-100 animate-[shimmer_1.5s_infinite] bg-[length:200%_100%]" />
      <div className="p-4 space-y-3">
        <div className="flex justify-between">
          <div className="h-5 bg-slate-100 rounded-lg w-2/3 animate-pulse" />
          <div className="h-5 bg-slate-100 rounded-lg w-12 animate-pulse" />
        </div>
        <div className="flex gap-2">
          <div className="h-4 bg-slate-100 rounded-full w-16 animate-pulse" />
          <div className="h-4 bg-slate-100 rounded-full w-20 animate-pulse" />
        </div>
        <div className="h-px bg-slate-100" />
        <div className="flex justify-between items-center">
          <div className="h-7 bg-slate-100 rounded-lg w-24 animate-pulse" />
          <div className="h-4 bg-slate-100 rounded-lg w-16 animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export function LoadingGrid() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {Array.from({ length: 6 }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </motion.div>
  );
}
