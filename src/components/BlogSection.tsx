import { motion } from 'framer-motion';
import { ArrowRight, Clock, CalendarDays } from 'lucide-react';

const posts = [
    {
        id: 1,
        title: 'Top Luxury Resorts in Bali',
        category: 'Luxury',
        readTime: '5 min read',
        date: 'May 2026',
        image:
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80',
        excerpt:
            'Wake up above the clouds in breathtaking villas surrounded by tropical paradise and world-class hospitality.',
    },
    {
        id: 2,
        title: 'Hidden Gems of Santorini',
        category: 'Travel Guide',
        readTime: '7 min read',
        date: 'April 2026',
        image:
            'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1200&q=80',
        excerpt:
            'Explore secret viewpoints, quiet beaches, and unforgettable sunsets beyond the tourist hotspots.',
    },
    {
        id: 3,
        title: 'How to Travel Like a VIP',
        category: 'Lifestyle',
        readTime: '4 min read',
        date: 'March 2026',
        image:
            'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&q=80',
        excerpt:
            'Private lounges, concierge experiences, luxury transfers, and seamless premium adventures around the world.',
    },
];

export function BlogSection() {
    return (
        <section
            id="blog"
            className="relative py-20 lg:py-28 bg-white overflow-hidden"
        >
            {/* Background decoration */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-0 w-72 h-72 bg-coral/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-500/10 rounded-full blur-[100px]" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-14">
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 bg-coral/10 border border-coral/20 rounded-full px-4 py-2 mb-5"
                    >
                        <span className="text-coral text-xs font-semibold uppercase tracking-[0.2em]">
                            Travel Journal
                        </span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl lg:text-5xl font-display font-bold text-navy leading-tight"
                    >
                        Stories & <span className="text-coral">Inspiration</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-slate-muted text-lg max-w-2xl mx-auto mt-5 leading-relaxed"
                    >
                        Curated travel guides, luxury escapes, and unforgettable experiences
                        designed for modern explorers.
                    </motion.p>
                </div>

                {/* Featured Article */}
                <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="relative rounded-3xl overflow-hidden mb-14 group"
                >
                    <div className="absolute inset-0">
                        <img
                            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1600&q=80"
                            alt="Featured destination"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

                    <div className="relative z-10 p-8 md:p-14 lg:p-20 max-w-3xl">
                        <div className="inline-flex items-center gap-2 bg-coral text-white text-xs uppercase tracking-widest font-semibold px-3 py-1.5 rounded-full mb-5">
                            Editor’s Pick
                        </div>

                        <h3 className="text-white text-3xl lg:text-5xl font-display font-bold leading-tight mb-5">
                            The Ultimate Luxury Escape Guide for 2026
                        </h3>

                        <p className="text-white/70 text-lg leading-relaxed mb-8">
                            Discover breathtaking destinations, world-class resorts, and
                            immersive experiences curated for travelers who seek elegance,
                            comfort, and unforgettable memories.
                        </p>

                        <motion.button
                            whileHover={{ x: 4 }}
                            className="inline-flex items-center gap-2 bg-coral hover:bg-coral-light text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300"
                        >
                            Read Full Story
                            <ArrowRight size={18} />
                        </motion.button>
                    </div>
                </motion.div>

                {/* Blog Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {posts.map((post, index) => (
                        <motion.article
                            key={post.id}
                            initial={{ opacity: 0, y: 35 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-80px' }}
                            transition={{
                                duration: 0.6,
                                delay: index * 0.1,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            whileHover={{ y: -6 }}
                            className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-card hover:shadow-card-hover transition-all duration-500"
                        >
                            {/* Image */}
                            <div className="relative overflow-hidden h-64">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                                <div className="absolute top-4 left-4">
                                    <span className="bg-white/90 backdrop-blur-sm text-navy text-xs font-semibold px-3 py-1.5 rounded-full">
                                        {post.category}
                                    </span>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                {/* Meta */}
                                <div className="flex items-center gap-4 text-slate-muted text-xs mb-4">
                                    <div className="flex items-center gap-1">
                                        <Clock size={14} />
                                        <span>{post.readTime}</span>
                                    </div>

                                    <div className="flex items-center gap-1">
                                        <CalendarDays size={14} />
                                        <span>{post.date}</span>
                                    </div>
                                </div>

                                {/* Title */}
                                <h3 className="text-xl font-display font-bold text-navy leading-snug mb-3 group-hover:text-coral transition-colors duration-300">
                                    {post.title}
                                </h3>

                                {/* Description */}
                                <p className="text-slate-muted text-sm leading-relaxed mb-6">
                                    {post.excerpt}
                                </p>

                                {/* CTA */}
                                <button className="inline-flex items-center gap-2 text-coral font-semibold text-sm group/button">
                                    Read Story
                                    <ArrowRight
                                        size={16}
                                        className="transition-transform duration-300 group-hover/button:translate-x-1"
                                    />
                                </button>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}