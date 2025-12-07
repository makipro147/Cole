'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { staggerContainer, staggerItem } from '@/lib/animations';

// Demo programs data - In production this would come from Supabase
const PROGRAMS = [
    {
        id: '1',
        name: 'Primer Año',
        grade_level: '1° Secundaria',
        description: 'Iniciamos el camino hacia la excelencia académica. Nuestro programa de primer año consolida las bases del aprendizaje con metodologías activas y acompañamiento personalizado.',
        features: ['Matemática aplicada', 'Comunicación integral', 'Ciencias naturales', 'Inglés intensivo', 'Arte y creatividad', 'Educación física'],
        schedule: 'Lunes a Viernes: 7:30 AM - 2:30 PM',
        color: 'from-blue-500 to-blue-600',
    },
    {
        id: '2',
        name: 'Segundo Año',
        grade_level: '2° Secundaria',
        description: 'Fortalecemos el pensamiento crítico y las habilidades de investigación. Introducimos proyectos interdisciplinarios que conectan el conocimiento con la realidad.',
        features: ['Álgebra y geometría', 'Redacción y literatura', 'Biología y química', 'Inglés intermedio', 'Robótica básica', 'Deportes'],
        schedule: 'Lunes a Viernes: 7:30 AM - 2:30 PM',
        color: 'from-emerald-500 to-emerald-600',
    },
    {
        id: '3',
        name: 'Tercer Año',
        grade_level: '3° Secundaria',
        description: 'Desarrollamos competencias avanzadas y liderazgo estudiantil. Preparamos a nuestros alumnos para asumir retos académicos de mayor complejidad.',
        features: ['Pre-cálculo', 'Análisis literario', 'Física experimental', 'Inglés avanzado', 'Programación', 'Oratoria'],
        schedule: 'Lunes a Viernes: 7:30 AM - 3:00 PM',
        color: 'from-purple-500 to-purple-600',
    },
    {
        id: '4',
        name: 'Cuarto Año',
        grade_level: '4° Secundaria',
        description: 'Orientación vocacional y preparación preuniversitaria. Talleres especializados que definen el camino profesional de nuestros estudiantes.',
        features: ['Trigonometría', 'Literatura universal', 'Química orgánica', 'Certificación inglés', 'Emprendimiento', 'Orientación vocacional'],
        schedule: 'Lunes a Viernes: 7:30 AM - 3:30 PM',
        color: 'from-orange-500 to-orange-600',
    },
    {
        id: '5',
        name: 'Quinto Año',
        grade_level: '5° Secundaria',
        description: 'Preparación intensiva para la universidad. Simulacros de admisión, refuerzo en áreas clave y desarrollo del proyecto de vida.',
        features: ['Preparación pre-universitaria', 'Razonamiento matemático', 'Razonamiento verbal', 'Proyecto de investigación', 'Simulacros de admisión', 'Tutoría personalizada'],
        schedule: 'Lunes a Viernes: 7:00 AM - 4:00 PM',
        color: 'from-gold-500 to-gold-600',
    },
];

export function NivelesSection() {
    const [activeTab, setActiveTab] = useState(0);
    const activeProgram = PROGRAMS[activeTab];

    return (
        <section id="niveles" className="py-20 md:py-32 bg-navy-950 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <ScrollReveal className="text-center mb-16">
                    <span className="inline-block px-4 py-1 bg-gold-500/10 border border-gold-500/20 rounded-full text-gold-400 text-sm font-medium mb-4">
                        Programas Académicos
                    </span>
                    <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
                        Niveles Educativos
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Cinco años de formación integral que preparan a nuestros estudiantes
                        para el éxito universitario y profesional.
                    </p>
                </ScrollReveal>

                {/* Tabs */}
                <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-12">
                    {PROGRAMS.map((program, index) => (
                        <button
                            key={program.id}
                            onClick={() => setActiveTab(index)}
                            className={`px-4 md:px-6 py-3 rounded-xl font-medium text-sm md:text-base transition-all duration-300 ${activeTab === index
                                    ? 'bg-gold-500 text-navy-950'
                                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                                }`}
                        >
                            {program.grade_level}
                        </button>
                    ))}
                </div>

                {/* Content */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeProgram.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="grid lg:grid-cols-2 gap-8 lg:gap-12"
                    >
                        {/* Left Content */}
                        <div className="bg-navy-900/50 backdrop-blur-sm border border-white/5 rounded-3xl p-6 md:p-8 lg:p-10">
                            {/* Badge */}
                            <div className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${activeProgram.color} rounded-full text-white text-sm font-medium mb-6`}>
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                                {activeProgram.grade_level}
                            </div>

                            <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-4">
                                {activeProgram.name} de Secundaria
                            </h3>

                            <p className="text-gray-300 leading-relaxed mb-6">
                                {activeProgram.description}
                            </p>

                            {/* Schedule */}
                            <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl mb-6">
                                <div className="w-10 h-10 bg-gold-500/20 rounded-lg flex items-center justify-center">
                                    <svg className="w-5 h-5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-gray-500 text-sm">Horario</p>
                                    <p className="text-white font-medium">{activeProgram.schedule}</p>
                                </div>
                            </div>

                            {/* CTA */}
                            <button
                                onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
                                className="w-full sm:w-auto px-6 py-3 bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold rounded-xl transition-all duration-300 flex items-center justify-center gap-2"
                            >
                                Solicitar Información
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </button>
                        </div>

                        {/* Right Content - Features */}
                        <div className="bg-gradient-to-br from-navy-900/80 to-navy-800/50 backdrop-blur-sm border border-white/5 rounded-3xl p-6 md:p-8 lg:p-10">
                            <h4 className="font-display text-xl font-bold text-white mb-6 flex items-center gap-3">
                                <div className="w-10 h-10 bg-gold-500/20 rounded-lg flex items-center justify-center">
                                    <svg className="w-5 h-5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                Áreas de Formación
                            </h4>

                            <motion.div
                                initial="hidden"
                                animate="visible"
                                variants={staggerContainer}
                                className="grid gap-3"
                            >
                                {activeProgram.features.map((feature, index) => (
                                    <motion.div
                                        key={feature}
                                        variants={staggerItem}
                                        custom={index}
                                        className="flex items-center gap-3 p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-colors group"
                                    >
                                        <div className={`w-8 h-8 bg-gradient-to-r ${activeProgram.color} rounded-lg flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}>
                                            {index + 1}
                                        </div>
                                        <span className="text-gray-300 group-hover:text-white transition-colors">
                                            {feature}
                                        </span>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
}
