import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface AuthLayoutProps {
    title: string;
    subtitle: string;
    children: ReactNode;
}

export function AuthLayout({
    title,
    subtitle,
    children,
}: AuthLayoutProps) {
    return (
        <section className="min-h-screen bg-navy flex items-center justify-center px-6 py-10 relative overflow-hidden">

            {/* Background effects */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-0 left-0 w-96 h-96 bg-coral/20 rounded-full blur-[120px]" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="relative z-10 w-full max-w-md"
            >
                <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-10">

                    {/* Logo */}
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-12 h-12 bg-coral rounded-2xl flex items-center justify-center">
                            <span className="text-white font-bold text-lg">
                                PJ
                            </span>
                        </div>

                        <div>
                            <h2 className="font-bold text-xl text-navy">
                                PJ Travel
                            </h2>
                            <p className="text-sm text-slate-muted">
                                Luxury Experiences
                            </p>
                        </div>
                    </div>

                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-navy mb-2">
                            {title}
                        </h1>

                        <p className="text-slate-muted">
                            {subtitle}
                        </p>
                    </div>

                    {children}
                </div>
            </motion.div>
        </section>
    );
}