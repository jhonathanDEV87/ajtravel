import { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    MapPin, Star, Wifi, Coffee, Plane,
    Waves, ArrowLeft, Calendar, ShieldCheck
} from 'lucide-react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { destinations } from '../data/destinations';

export function DestinationDetails() {
    const { slug } = useParams();
    const navigate = useNavigate();

    const destination = destinations.find(d => d.slug === slug);

    // Auto-scroll al inicio cuando cambia el destino
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    if (!destination) return <NotFoundState />;

    // Formateador de moneda profesional
    const formatter = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
    });

    return (
        <main className="min-h-screen bg-white">
            {/* --- HERO SECTION --- */}
            <section className="relative h-[70vh] lg:h-[85vh] w-full overflow-hidden">
                <motion.img
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    src={destination.image}
                    alt={destination.title}
                    className="w-full h-full object-cover"
                />

                {/* Overlay Sofisticado */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70" />

                {/* Navigation */}
                <nav className="absolute top-0 left-0 right-0 p-8 z-20">
                    <div className="max-w-7xl mx-auto">
                        <button
                            onClick={() => navigate(-1)}
                            className="group flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full text-white hover:bg-white transition-all duration-300 hover:text-navy"
                        >
                            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                            <span className="text-sm font-medium">Explore Destinations</span>
                        </button>
                    </div>
                </nav>

                {/* Hero Title Container */}
                <div className="absolute bottom-0 left-0 right-0 py-16 z-10">
                    <div className="max-w-7xl mx-auto px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <div className="flex items-center gap-3 text-white/90 mb-6">
                                <span className="bg-coral px-3 py-1 rounded text-[10px] uppercase tracking-[0.2em] font-bold">
                                    Premium
                                </span>
                                <div className="flex items-center gap-1">
                                    <MapPin size={14} className="text-coral" />
                                    <span className="text-sm font-light tracking-wide italic">{destination.location || 'Global Discovery'}</span>
                                </div>
                            </div>

                            <h1 className="text-6xl lg:text-8xl font-serif font-bold text-white mb-8 tracking-tight">
                                {destination.title}
                            </h1>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* --- MAIN CONTENT --- */}
            <section className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
                <div className="grid lg:grid-cols-12 gap-16">

                    {/* Columna Izquierda: Información (8 de 12 columnas) */}
                    <div className="lg:col-span-8">
                        <div className="flex flex-wrap gap-8 pb-12 mb-12 border-b border-slate-100">
                            <StatItem icon={<Star className="fill-coral text-coral" />} label="4.95" sublabel="Guest Rating" />
                            <StatItem icon={<Calendar className="text-navy" />} label="Year Round" sublabel="Best time to visit" />
                            <StatItem icon={<ShieldCheck className="text-navy" />} label="Verified" sublabel="Luxury Standard" />
                        </div>

                        <article className="prose prose-slate lg:prose-lg max-w-none">
                            <h2 className="text-4xl font-serif text-navy mb-8">The Experience</h2>
                            <p className="text-slate-600 leading-relaxed first-letter:text-5xl first-letter:font-bold first-letter:text-navy first-letter:mr-3 first-letter:float-left">
                                {destination.description || "Immerse yourself in a world where luxury meets nature. This curated destination offers more than just a stay; it provides a narrative of elegance and tranquility tailored for the discerning traveler."}
                            </p>
                        </article>

                        {/* Amenities Grid */}
                        <div className="mt-20">
                            <h3 className="text-2xl font-bold text-navy mb-10">Signature Amenities</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <AmenityCard icon={<Wifi />} label="Ultra-Fast WiFi" />
                                <AmenityCard icon={<Coffee />} label="Private Chef" />
                                <AmenityCard icon={<Plane />} label="VIP Transfer" />
                                <AmenityCard icon={<Waves />} label="Infinity Pool" />
                            </div>
                        </div>
                    </div>

                    {/* Columna Derecha: Sidebar de Reserva (4 de 12 columnas) */}
                    <aside className="lg:col-span-4">
                        <div className="sticky top-32">
                            <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8 shadow-sm">
                                <div className="flex justify-between items-end mb-8">
                                    <div>
                                        <p className="text-slate-400 text-xs uppercase tracking-widest mb-1">Price starts at</p>
                                        <h3 className="text-4xl font-bold text-navy">{formatter.format(1299)}</h3>
                                    </div>
                                    <span className="text-slate-500 pb-1 text-sm">/ night</span>
                                </div>

                                <div className="space-y-4 mb-8">
                                    <BookingInput label="Check In" type="date" />
                                    <BookingInput label="Guests" type="select" options={['1 Guest', '2 Guests', '4+ Guests']} />
                                </div>

                                <button className="w-full bg-navy hover:bg-navy/90 text-white py-5 rounded-2xl font-bold transition-all transform hover:scale-[1.01] active:scale-[0.98] shadow-xl shadow-navy/10">
                                    Check Availability
                                </button>

                                <p className="text-center text-slate-400 text-xs mt-6 flex items-center justify-center gap-2">
                                    <ShieldCheck size={14} /> Best Price Guarantee
                                </p>
                            </div>
                        </div>
                    </aside>

                </div>
            </section>
        </main>
    );
}

// --- COMPONENTES AUXILIARES (Atomic Design) ---

function StatItem({ icon, label, sublabel }: { icon: any, label: string, sublabel: string }) {
    return (
        <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center text-navy">
                {icon}
            </div>
            <div>
                <p className="font-bold text-navy block leading-tight">{label}</p>
                <p className="text-xs text-slate-400 uppercase tracking-tighter">{sublabel}</p>
            </div>
        </div>
    );
}

function AmenityCard({ icon, label }: { icon: any, label: string }) {
    return (
        <div className="p-6 rounded-2xl border border-slate-50 bg-white hover:border-coral/20 hover:shadow-md transition-all group">
            <div className="text-slate-400 group-hover:text-coral transition-colors mb-4 italic">
                {icon}
            </div>
            <span className="text-sm font-semibold text-navy">{label}</span>
        </div>
    );
}

function BookingInput({ label, type, options }: any) {
    return (
        <div>
            <label className="block text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-2 ml-1">{label}</label>
            {type === 'select' ? (
                <select className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-coral/20 focus:border-coral outline-none appearance-none cursor-pointer">
                    {options.map((opt: string) => <option key={opt}>{opt}</option>)}
                </select>
            ) : (
                <input type={type} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-coral/20 focus:border-coral outline-none cursor-pointer" />
            )}
        </div>
    );
}

function NotFoundState() {
    return (
        <div className="h-screen flex items-center justify-center">
            <div className="text-center">
                <h2 className="text-2xl font-serif mb-4">Destination not found</h2>
                <Link to="/" className="text-coral underline underline-offset-8">Return to exploration</Link>
            </div>
        </div>
    );
}