'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { staggerContainer, staggerItem } from '@/lib/animations';

// Demo testimonials - In production this would come from Supabase
const TESTIMONIALS = [
    {
        id: '1',
        name: 'María Elena Rodríguez',
        role: 'Madre de familia',
        quote: 'Mi hijo ha desarrollado una pasión por el aprendizaje que no tenía antes. Los profesores realmente se preocupan por cada estudiante y el ambiente es increíble.',
        rating: 5,
    },
    {
        id: '2',
        name: 'Carlos Mendoza Vega',
        role: 'Padre de familia',
        quote: 'La formación en valores que recibe mi hija es excepcional. Además del excelente nivel académico, han cultivado en ella responsabilidad y empatía.',
        rating: 5,
    },
    {
        id: '3',
        name: 'Ana Lucía Torres',
        role: 'Egresada 2023',
        quote: 'Gracias al colegio ingresé a la universidad en primer puesto. La preparación preuniversitaria y el apoyo de mis profesores fueron fundamentales para mi éxito.',
        rating: 5,
    },
    {
        id: '4',
        name: 'Roberto Sánchez',
        role: 'Padre de familia',
        quote: 'Buscábamos un colegio que combinara excelencia académica con formación integral. San Martín de Porres superó nuestras expectativas en todo sentido.',
        rating: 5,
    },
    {
        id: '5',
        name: 'Luciana Flores',
        role: 'Alumna de 4° año',
        quote: 'Me encanta venir al colegio. Las clases son dinámicas, los laboratorios están bien equipados y los profesores siempre nos motivan a dar lo mejor.',
        rating: 5,
    },
    {
        id: '6',
        name: 'Pedro Castillo Vargas',
        role: 'Padre de familia',
        quote: 'Mis dos hijos estudian aquí y estoy muy satisfecho. La comunicación con los padres es constante y transparente. Recomiendo este colegio sin dudarlo.',
        rating: 4,
    },
];

function StarRating({ rating }: { rating: number }) {
    return (
        <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
                <svg
                    key={star}
                    className={`w-5 h-5 ${star <= rating ? 'text-gold-500' : 'text-gray-600'}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
            ))}
        </div>
    );
}

export function TestimonialesSection() {
    const [activeIndex, setActiveIndex] = useState(0);
    const itemsPerPage = 3;
    const totalPages = Math.ceil(TESTIMONIALS.length / itemsPerPage);

    const visibleTestimonials = TESTIMONIALS.slice(
        activeIndex * itemsPerPage,
        (activeIndex + 1) * itemsPerPage
    );

    return (
        <section id="testimoniales" className="py-20 md:py-32 bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute inset-0 opacity-30">
                <div className="absolute top-1/4 left-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-navy-600/20 rounded-full blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <ScrollReveal className="text-center mb-16">
                    <span className="inline-block px-4 py-1 bg-gold-500/10 border border-gold-500/20 rounded-full text-gold-400 text-sm font-medium mb-4">
                        Lo que dicen de nosotros
                    </span>
                    <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
                        Testimonios
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        La experiencia de padres y alumnos que forman parte de nuestra
                        comunidad educativa.
                    </p>
                </ScrollReveal>

                {/* Testimonials Grid */}
                <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
                >
                    {visibleTestimonials.map((testimonial, index) => (
                        <motion.div
                            key={testimonial.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="bg-navy-900/50 backdrop-blur-sm border border-white/5 rounded-3xl p-6 md:p-8 hover:border-gold-500/20 transition-all duration-300 group"
                        >
                            {/* Quote Icon */}
                            <div className="w-12 h-12 bg-gold-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-gold-500 group-hover:text-navy-950 transition-colors">
                                <svg className="w-6 h-6 text-gold-500 group-hover:text-navy-950" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                                </svg>
                            </div>

                            {/* Rating */}
                            <StarRating rating={testimonial.rating} />

                            {/* Quote */}
                            <p className="text-gray-300 leading-relaxed mt-4 mb-6">
                                &ldquo;{testimonial.quote}&rdquo;
                            </p>

                            {/* Author */}
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-gold-500 to-gold-600 rounded-full flex items-center justify-center text-navy-950 font-bold text-lg">
                                    {testimonial.name.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="text-white font-semibold">
                                        {testimonial.name}
                                    </h4>
                                    <p className="text-gray-500 text-sm">{testimonial.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="flex items-center justify-center gap-3">
                        <button
                            onClick={() => setActiveIndex(Math.max(0, activeIndex - 1))}
                            disabled={activeIndex === 0}
                            className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center text-white transition-colors"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>

                        {Array.from({ length: totalPages }).map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setActiveIndex(index)}
                                className={`w-3 h-3 rounded-full transition-all duration-300 ${activeIndex === index
                                        ? 'bg-gold-500 w-8'
                                        : 'bg-white/20 hover:bg-white/40'
                                    }`}
                            />
                        ))}

                        <button
                            onClick={() => setActiveIndex(Math.min(totalPages - 1, activeIndex + 1))}
                            disabled={activeIndex === totalPages - 1}
                            className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center text-white transition-colors"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}
