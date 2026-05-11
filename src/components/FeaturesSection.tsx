import { motion } from 'framer-motion';
import { Shield, Headphones, Map, CreditCard } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Safe & Trusted',
    description: 'Every destination is vetted by our travel experts for safety and quality.',
    color: 'bg-blue-50 text-blue-500',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Our concierge team is available around the clock, wherever you are.',
    color: 'bg-coral/10 text-coral',
  },
  {
    icon: Map,
    title: 'Curated Itineraries',
    description: 'Thoughtfully designed routes that maximize every moment of your trip.',
    color: 'bg-emerald-50 text-emerald-500',
  },
  {
    icon: CreditCard,
    title: 'Best Price Guarantee',
    description: 'We match any price. No hidden fees, total transparency always.',
    color: 'bg-purple-50 text-purple-500',
  },
];

export function FeaturesSection() {
  return (
    <section id="experiences" className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-navy font-display font-bold text-4xl lg:text-5xl mb-4"
          >
            Why choose <em className="not-italic text-coral">PJ Travel</em>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-slate-muted font-sans text-lg max-w-xl mx-auto"
          >
            We believe travel should be seamless, memorable, and truly yours.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4, boxShadow: '0 16px 40px rgba(30,41,59,0.1)' }}
                className="bg-white border border-slate-100 rounded-2xl p-6 shadow-card cursor-default"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${feature.color}`}>
                  <Icon size={22} />
                </div>
                <h3 className="text-navy font-display font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-slate-muted font-sans text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
