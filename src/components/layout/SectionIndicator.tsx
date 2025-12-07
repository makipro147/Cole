'use client';

import { motion } from 'framer-motion';
import { useScrollProgress, scrollToSection } from '@/hooks/useScrollProgress';
import { fadeInRight } from '@/lib/animations';

const SECTIONS = [
    { id: 'hero', label: 'Inicio' },
    { id: 'historia', label: 'Historia' },
    { id: 'propuesta', label: 'Propuesta' },
    { id: 'galeria', label: 'Galería' },
    { id: 'testimoniales', label: 'Testimonios' },
    { id: 'niveles', label: 'Niveles' },
    { id: 'contacto', label: 'Contacto' },
];

export function SectionIndicator() {
    const { activeSection, progress } = useScrollProgress();

    return (
        <motion.div
            variants={fadeInRight}
            initial="hidden"
            animate="visible"
            className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-end gap-3"
        >
            {/* Progress Line */}
            <div className="absolute right-[7px] top-0 bottom-0 w-[2px] bg-white/10 rounded-full overflow-hidden">
                <motion.div
                    className="w-full bg-gold-500 rounded-full origin-top"
                    style={{ height: `${progress * 100}%` }}
                />
            </div>

            {/* Section Dots */}
            {SECTIONS.map((section, index) => (
                <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className="group relative flex items-center gap-3"
                    aria-label={`Ir a ${section.label}`}
                >
                    {/* Label (shown on hover) */}
                    <span
                        className={`text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${activeSection === section.id ? 'text-gold-400' : 'text-gray-400'
                            }`}
                    >
                        {section.label}
                    </span>

                    {/* Dot */}
                    <div className="relative z-10">
                        <div
                            className={`w-4 h-4 rounded-full border-2 transition-all duration-300 ${activeSection === section.id
                                    ? 'bg-gold-500 border-gold-500 scale-125'
                                    : 'bg-transparent border-white/30 hover:border-white/60'
                                }`}
                        />
                        {activeSection === section.id && (
                            <motion.div
                                layoutId="activeIndicator"
                                className="absolute inset-0 bg-gold-500/30 rounded-full"
                                initial={false}
                                animate={{ scale: [1, 1.5, 1] }}
                                transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
                            />
                        )}
                    </div>
                </button>
            ))}

            {/* Section Number */}
            <div className="mt-4 text-right">
                <span className="text-gold-500 font-display font-bold text-2xl">
                    {String(SECTIONS.findIndex((s) => s.id === activeSection) + 1).padStart(2, '0')}
                </span>
                <span className="text-white/30 text-sm">
                    /{String(SECTIONS.length).padStart(2, '0')}
                </span>
            </div>
        </motion.div>
    );
}
