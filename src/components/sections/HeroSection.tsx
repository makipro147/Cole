'use client';

import { motion } from 'framer-motion';
import { VideoBackgroundFallback } from '@/components/ui/VideoBackground';
import { AnimatedText, AnimatedCounter } from '@/components/ui/AnimatedText';
import { scrollToSection } from '@/hooks/useScrollProgress';
import { staggerContainer, staggerItem, fadeInUp } from '@/lib/animations';

const STATS = [
    { value: 29, suffix: '+', label: 'Años de experiencia' },
    { value: 850, suffix: '+', label: 'Estudiantes' },
    { value: 45, suffix: '', label: 'Docentes' },
    { value: 98, suffix: '%', label: 'Ingresantes' },
];

export function HeroSection() {
    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
            {/* Video Background - Using fallback gradient for now */}
            <VideoBackgroundFallback className="z-0">
                {/* Animated gradient orbs */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-500/20 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-navy-600/30 rounded-full blur-3xl animate-pulse delay-1000" />
            </VideoBackgroundFallback>

            {/* Main Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    className="text-center"
                >
                    {/* Badge */}
                    <motion.div variants={staggerItem} className="mb-6">
                        <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full text-sm text-gold-400">
                            <span className="w-2 h-2 bg-gold-500 rounded-full animate-pulse" />
                            Matrículas Abiertas 2025
                        </span>
                    </motion.div>

                    {/* Main Title */}
                    <motion.h1
                        variants={staggerItem}
                        className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
                    >
                        Colegio Particular
                        <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-gold-500 to-gold-400">
                            San Martín de Porres
                        </span>
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        variants={staggerItem}
                        className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto mb-8 leading-relaxed"
                    >
                        Formando líderes con valores para el futuro. Más de 25 años de
                        excelencia educativa en El Porvenir, Trujillo.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        variants={staggerItem}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
                    >
                        <button
                            onClick={() => scrollToSection('contacto')}
                            className="w-full sm:w-auto px-8 py-4 bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-gold-500/25"
                        >
                            Solicitar Información
                        </button>
                        <button
                            onClick={() => scrollToSection('propuesta')}
                            className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold rounded-xl transition-all duration-300"
                        >
                            Conocer Más
                        </button>
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        variants={staggerContainer}
                        className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
                    >
                        {STATS.map((stat) => (
                            <motion.div
                                key={stat.label}
                                variants={staggerItem}
                                className="text-center"
                            >
                                <div className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2">
                                    <AnimatedCounter
                                        target={stat.value}
                                        suffix={stat.suffix}
                                        duration={2.5}
                                    />
                                </div>
                                <p className="text-gray-400 text-sm">{stat.label}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 0.6 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
            >
                <button
                    onClick={() => scrollToSection('historia')}
                    className="flex flex-col items-center gap-2 text-white/60 hover:text-white transition-colors group"
                    aria-label="Scroll to next section"
                >
                    <span className="text-xs uppercase tracking-widest">Descubre más</span>
                    <div className="w-6 h-10 border-2 border-current rounded-full flex items-start justify-center p-1">
                        <motion.div
                            animate={{ y: [0, 12, 0] }}
                            transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                ease: 'easeInOut',
                            }}
                            className="w-1.5 h-3 bg-current rounded-full"
                        />
                    </div>
                </button>
            </motion.div>

            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-navy-950 to-transparent z-[1]" />
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-navy-950 to-transparent z-[1]" />
        </section>
    );
}
