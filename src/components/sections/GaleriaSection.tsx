'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Image from 'next/image';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { staggerContainer, staggerItem } from '@/lib/animations';

// Demo gallery data - In production this would come from Supabase
const GALLERY_ITEMS = [
    {
        id: '1',
        title: 'Aulas Modernas',
        description: 'Espacios de aprendizaje equipados con tecnología de punta',
        image_url: 'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=800',
        category: 'Aulas',
    },
    {
        id: '2',
        title: 'Laboratorio de Ciencias',
        description: 'Experimentos prácticos que complementan la teoría',
        image_url: 'https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=800',
        category: 'Laboratorios',
    },
    {
        id: '3',
        title: 'Laboratorio de Cómputo',
        description: 'Tecnología actualizada para el aprendizaje digital',
        image_url: 'https://images.pexels.com/photos/1181243/pexels-photo-1181243.jpeg?auto=compress&cs=tinysrgb&w=800',
        category: 'Laboratorios',
    },
    {
        id: '4',
        title: 'Cancha Deportiva',
        description: 'Instalaciones deportivas para el desarrollo físico',
        image_url: 'https://images.pexels.com/photos/3621104/pexels-photo-3621104.jpeg?auto=compress&cs=tinysrgb&w=800',
        category: 'Deportes',
    },
    {
        id: '5',
        title: 'Biblioteca',
        description: 'Amplia colección de libros y recursos de estudio',
        image_url: 'https://images.pexels.com/photos/1370295/pexels-photo-1370295.jpeg?auto=compress&cs=tinysrgb&w=800',
        category: 'Aulas',
    },
    {
        id: '6',
        title: 'Ceremonia de Graduación',
        description: 'Celebrando los logros de nuestros egresados',
        image_url: 'https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=800',
        category: 'Eventos',
    },
    {
        id: '7',
        title: 'Día del Logro',
        description: 'Exposición de proyectos estudiantiles',
        image_url: 'https://images.pexels.com/photos/8923262/pexels-photo-8923262.jpeg?auto=compress&cs=tinysrgb&w=800',
        category: 'Eventos',
    },
    {
        id: '8',
        title: 'Olimpiadas Deportivas',
        description: 'Competencias que fomentan el espíritu deportivo',
        image_url: 'https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg?auto=compress&cs=tinysrgb&w=800',
        category: 'Deportes',
    },
];

const CATEGORIES = ['Todos', 'Aulas', 'Laboratorios', 'Deportes', 'Eventos'];

export function GaleriaSection() {
    const [activeCategory, setActiveCategory] = useState('Todos');
    const [selectedImage, setSelectedImage] = useState<typeof GALLERY_ITEMS[0] | null>(null);

    const filteredItems = activeCategory === 'Todos'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter(item => item.category === activeCategory);

    return (
        <section id="galeria" className="py-20 md:py-32 bg-navy-950 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <ScrollReveal className="text-center mb-12">
                    <span className="inline-block px-4 py-1 bg-gold-500/10 border border-gold-500/20 rounded-full text-gold-400 text-sm font-medium mb-4">
                        Nuestras Instalaciones
                    </span>
                    <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
                        Galería
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Conoce nuestros espacios diseñados para el aprendizaje y el
                        desarrollo integral de nuestros estudiantes.
                    </p>
                </ScrollReveal>

                {/* Category Filters */}
                <ScrollReveal className="flex flex-wrap justify-center gap-3 mb-12">
                    {CATEGORIES.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === category
                                    ? 'bg-gold-500 text-navy-950'
                                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </ScrollReveal>

                {/* Gallery Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredItems.map((item) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                className="group cursor-pointer"
                                onClick={() => setSelectedImage(item)}
                            >
                                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-navy-800">
                                    <Image
                                        src={item.image_url}
                                        alt={item.title}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                    />
                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                    {/* Content */}
                                    <div className="absolute inset-0 p-4 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <span className="text-gold-400 text-xs font-medium mb-1">
                                            {item.category}
                                        </span>
                                        <h3 className="text-white font-semibold text-lg">
                                            {item.title}
                                        </h3>
                                    </div>

                                    {/* Expand Icon */}
                                    <div className="absolute top-4 right-4 w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                                        </svg>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/95 backdrop-blur-md"
                        onClick={() => setSelectedImage(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="relative max-w-4xl w-full"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Close Button */}
                            <button
                                onClick={() => setSelectedImage(null)}
                                className="absolute -top-12 right-0 text-white/60 hover:text-white transition-colors"
                            >
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>

                            {/* Image */}
                            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden">
                                <Image
                                    src={selectedImage.image_url}
                                    alt={selectedImage.title}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 1024px) 100vw, 1024px"
                                    priority
                                />
                            </div>

                            {/* Caption */}
                            <div className="mt-4 text-center">
                                <span className="text-gold-400 text-sm font-medium">
                                    {selectedImage.category}
                                </span>
                                <h3 className="text-white text-xl font-display font-bold mt-1">
                                    {selectedImage.title}
                                </h3>
                                <p className="text-gray-400 mt-2">
                                    {selectedImage.description}
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
