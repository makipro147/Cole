'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { staggerContainer, staggerItem } from '@/lib/animations';

const PILLARS = [
    {
        number: '01',
        title: 'Formación Integral',
        description: 'Desarrollo equilibrado de las dimensiones cognitiva, emocional, física y espiritual de cada estudiante.',
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
        ),
    },
    {
        number: '02',
        title: 'Tecnología Educativa',
        description: 'Aulas equipadas con tecnología moderna, laboratorios de cómputo y herramientas digitales de aprendizaje.',
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
        ),
    },
    {
        number: '03',
        title: 'Docentes Calificados',
        description: 'Equipo de profesores con vocación, experiencia y actualización permanente en metodologías pedagógicas.',
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
        ),
    },
    {
        number: '04',
        title: 'Preparación Universitaria',
        description: 'Programa intensivo de preparación preuniversitaria con alto índice de ingresantes a prestigiosas universidades.',
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
            </svg>
        ),
    },
];

const FEATURES = [
    'Inglés intensivo desde 1° de secundaria',
    'Talleres de robótica y programación',
    'Club de ciencias y matemáticas',
    'Actividades deportivas y culturales',
    'Orientación vocacional personalizada',
    'Simulacros de admisión universitaria',
];

export function PropuestaSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start'],
    });

    const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const y2 = useTransform(scrollYProgress, [0, 1], [-50, 50]);
    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

    return (
        <section
            ref={containerRef}
            id="propuesta"
            className="py-20 md:py-32 bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 relative overflow-hidden"
        >
            {/* Parallax Background Elements */}
            <motion.div
                style={{ y: y1, opacity }}
                className="absolute top-20 right-10 w-72 h-72 bg-gold-500/5 rounded-full blur-3xl"
            />
            <motion.div
                style={{ y: y2, opacity }}
                className="absolute bottom-20 left-10 w-96 h-96 bg-navy-600/10 rounded-full blur-3xl"
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <ScrollReveal className="text-center mb-16 md:mb-20">
                    <span className="inline-block px-4 py-1 bg-gold-500/10 border border-gold-500/20 rounded-full text-gold-400 text-sm font-medium mb-4">
                        Educación de Calidad
                    </span>
                    <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
                        Propuesta Educativa
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Un modelo educativo que combina rigor académico, innovación y
                        formación integral para preparar a los líderes del mañana.
                    </p>
                </ScrollReveal>

                {/* Pillars Grid */}
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                    className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
                >
                    {PILLARS.map((pillar, index) => (
                        <motion.div
                            key={pillar.title}
                            variants={staggerItem}
                            className="group relative"
                        >
                            <div className="bg-navy-900/50 backdrop-blur-sm border border-white/5 rounded-3xl p-6 h-full hover:border-gold-500/30 transition-all duration-500 hover:-translate-y-2">
                                {/* Number */}
                                <span className="absolute -top-3 -right-3 w-12 h-12 bg-gold-500 rounded-2xl flex items-center justify-center font-display font-bold text-navy-950 text-lg group-hover:scale-110 transition-transform">
                                    {pillar.number}
                                </span>

                                {/* Icon */}
                                <div className="w-16 h-16 bg-gold-500/10 rounded-2xl flex items-center justify-center text-gold-500 mb-6 group-hover:bg-gold-500 group-hover:text-navy-950 transition-all duration-300">
                                    {pillar.icon}
                                </div>

                                {/* Content */}
                                <h3 className="font-display text-xl font-bold text-white mb-3">
                                    {pillar.title}
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {pillar.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Features Section */}
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <ScrollReveal direction="left">
                        <div>
                            <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-6">
                                ¿Por qué elegir
                                <span className="text-gold-500"> San Martín de Porres</span>?
                            </h3>
                            <p className="text-gray-400 mb-8 leading-relaxed">
                                Nuestro programa educativo está diseñado para desarrollar el
                                máximo potencial de cada estudiante, combinando una sólida base
                                académica con habilidades del siglo XXI.
                            </p>

                            <ul className="space-y-4">
                                {FEATURES.map((feature, index) => (
                                    <motion.li
                                        key={feature}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1, duration: 0.5 }}
                                        className="flex items-center gap-3"
                                    >
                                        <div className="w-6 h-6 bg-gold-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                                            <svg className="w-4 h-4 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <span className="text-gray-300">{feature}</span>
                                    </motion.li>
                                ))}
                            </ul>
                        </div>
                    </ScrollReveal>

                    {/* Right Card */}
                    <ScrollReveal direction="right">
                        <div className="relative">
                            {/* Decorative gradient */}
                            <div className="absolute -inset-4 bg-gradient-to-r from-gold-500/20 to-navy-600/20 rounded-3xl blur-2xl" />

                            <div className="relative bg-gradient-to-br from-navy-800/80 to-navy-900/80 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-10">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-14 h-14 bg-gold-500 rounded-2xl flex items-center justify-center">
                                        <svg className="w-7 h-7 text-navy-950" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-gold-400 text-sm font-medium">Garantía de</p>
                                        <h4 className="text-white text-xl font-display font-bold">Calidad Educativa</h4>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-center justify-between py-3 border-b border-white/10">
                                        <span className="text-gray-400">Ratio alumno/profesor</span>
                                        <span className="text-white font-semibold">15:1</span>
                                    </div>
                                    <div className="flex items-center justify-between py-3 border-b border-white/10">
                                        <span className="text-gray-400">Horas de inglés/semana</span>
                                        <span className="text-white font-semibold">8 horas</span>
                                    </div>
                                    <div className="flex items-center justify-between py-3 border-b border-white/10">
                                        <span className="text-gray-400">Laboratorios disponibles</span>
                                        <span className="text-white font-semibold">5</span>
                                    </div>
                                    <div className="flex items-center justify-between py-3">
                                        <span className="text-gray-400">Índice de ingresantes</span>
                                        <span className="text-gold-500 font-bold text-lg">98%</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
}
