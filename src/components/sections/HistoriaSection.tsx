'use client';

import { motion } from 'framer-motion';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { staggerContainer, staggerItem, fadeInUp, fadeInLeft, fadeInRight } from '@/lib/animations';

const TIMELINE = [
    {
        year: '1995',
        title: 'Fundación',
        description: 'Nace el Colegio Particular San Martín de Porres con la visión de brindar educación de calidad en El Porvenir.',
    },
    {
        year: '2005',
        title: 'Expansión',
        description: 'Ampliación de instalaciones con nuevos laboratorios de ciencias y cómputo para fortalecer el aprendizaje.',
    },
    {
        year: '2015',
        title: 'Innovación',
        description: 'Implementación del programa de tecnología educativa y metodologías de enseñanza activa.',
    },
    {
        year: '2024',
        title: 'Excelencia',
        description: 'Reconocidos como uno de los mejores colegios de La Libertad, con alto índice de ingresantes a universidades.',
    },
];

const VALUES = [
    {
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
        ),
        title: 'Excelencia Académica',
        description: 'Currículo actualizado y metodologías innovadoras de enseñanza.',
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
        ),
        title: 'Formación en Valores',
        description: 'Cultivamos la integridad, respeto y solidaridad en cada estudiante.',
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
        ),
        title: 'Comunidad Unida',
        description: 'Padres, docentes y alumnos trabajando juntos por el éxito.',
    },
];

export function HistoriaSection() {
    return (
        <section id="historia" className="py-20 md:py-32 bg-navy-950 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIwOS0xLjc5MS00LTQtNHMtNCAxLjc5MS00IDQgMS43OTEgNCA0IDQgNC0xLjc5MSA0LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] bg-repeat" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <ScrollReveal className="text-center mb-16 md:mb-20">
                    <span className="inline-block px-4 py-1 bg-gold-500/10 border border-gold-500/20 rounded-full text-gold-400 text-sm font-medium mb-4">
                        Desde 1995
                    </span>
                    <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
                        Nuestra Historia
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Más de dos décadas dedicados a formar a los líderes del mañana,
                        con compromiso, pasión y excelencia educativa.
                    </p>
                </ScrollReveal>

                {/* Timeline */}
                <div className="mb-20">
                    <div className="relative">
                        {/* Timeline Line */}
                        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold-500 via-gold-500/50 to-transparent" />

                        {/* Timeline Items */}
                        <motion.div
                            variants={staggerContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: '-100px' }}
                            className="space-y-12"
                        >
                            {TIMELINE.map((item, index) => (
                                <motion.div
                                    key={item.year}
                                    variants={staggerItem}
                                    className={`relative flex items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                                        }`}
                                >
                                    {/* Content */}
                                    <div
                                        className={`flex-1 pl-12 md:pl-0 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'
                                            }`}
                                    >
                                        <div
                                            className={`bg-navy-900/50 backdrop-blur-sm border border-white/5 rounded-2xl p-6 hover:border-gold-500/20 transition-colors ${index % 2 === 0 ? 'md:ml-auto' : 'md:mr-auto'
                                                } max-w-md`}
                                        >
                                            <span className="text-gold-500 font-display text-2xl font-bold">
                                                {item.year}
                                            </span>
                                            <h3 className="text-white font-semibold text-xl mt-2 mb-3">
                                                {item.title}
                                            </h3>
                                            <p className="text-gray-400 text-sm leading-relaxed">
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Dot */}
                                    <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 bg-gold-500 rounded-full border-4 border-navy-950 z-10" />

                                    {/* Spacer for alternating layout */}
                                    <div className="hidden md:block flex-1" />
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </div>

                {/* Mission & Values */}
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Mission */}
                    <ScrollReveal direction="left">
                        <div className="bg-gradient-to-br from-navy-900/80 to-navy-800/50 backdrop-blur-sm border border-white/5 rounded-3xl p-8 md:p-10">
                            <div className="w-14 h-14 bg-gold-500/10 rounded-2xl flex items-center justify-center mb-6">
                                <svg className="w-7 h-7 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h3 className="font-display text-2xl font-bold text-white mb-4">
                                Nuestra Misión
                            </h3>
                            <p className="text-gray-300 leading-relaxed mb-6">
                                Brindar una educación integral de calidad que forme estudiantes
                                competentes, con valores sólidos y preparados para enfrentar
                                los desafíos del siglo XXI, contribuyendo al desarrollo de
                                nuestra comunidad en El Porvenir.
                            </p>
                            <h3 className="font-display text-2xl font-bold text-white mb-4">
                                Nuestra Visión
                            </h3>
                            <p className="text-gray-300 leading-relaxed">
                                Ser reconocidos como la institución educativa líder en La Libertad,
                                destacando por nuestra excelencia académica, innovación pedagógica
                                y formación de ciudadanos íntegros.
                            </p>
                        </div>
                    </ScrollReveal>

                    {/* Values */}
                    <div className="space-y-4">
                        {VALUES.map((value, index) => (
                            <ScrollReveal key={value.title} direction="right" delay={index * 0.1}>
                                <div className="bg-navy-900/30 backdrop-blur-sm border border-white/5 rounded-2xl p-6 flex items-start gap-4 hover:border-gold-500/20 hover:bg-navy-900/50 transition-all duration-300 group">
                                    <div className="w-12 h-12 bg-gold-500/10 rounded-xl flex items-center justify-center text-gold-500 flex-shrink-0 group-hover:bg-gold-500 group-hover:text-navy-950 transition-colors">
                                        {value.icon}
                                    </div>
                                    <div>
                                        <h4 className="text-white font-semibold text-lg mb-1">
                                            {value.title}
                                        </h4>
                                        <p className="text-gray-400 text-sm leading-relaxed">
                                            {value.description}
                                        </p>
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
