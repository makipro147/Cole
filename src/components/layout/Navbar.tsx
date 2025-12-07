'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useScrollProgress, scrollToSection } from '@/hooks/useScrollProgress';
import { navbarVariants, mobileMenuVariants, staggerContainer, staggerItem } from '@/lib/animations';

const NAV_ITEMS = [
    { id: 'historia', label: 'Historia' },
    { id: 'propuesta', label: 'Propuesta' },
    { id: 'galeria', label: 'Galería' },
    { id: 'testimoniales', label: 'Testimonios' },
    { id: 'niveles', label: 'Niveles' },
    { id: 'contacto', label: 'Contacto' },
];

export function Navbar() {
    const { isScrolled, activeSection } = useScrollProgress();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Close mobile menu on resize
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setIsMobileMenuOpen(false);
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isMobileMenuOpen]);

    const handleNavClick = (sectionId: string) => {
        scrollToSection(sectionId);
        setIsMobileMenuOpen(false);
    };

    return (
        <motion.nav
            variants={navbarVariants}
            initial="hidden"
            animate="visible"
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || isMobileMenuOpen
                    ? 'bg-navy-950/95 backdrop-blur-md shadow-lg'
                    : 'bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 md:h-20">
                    {/* Logo */}
                    <Link
                        href="/"
                        onClick={() => scrollToSection('hero')}
                        className="flex items-center gap-3 group"
                    >
                        <div className="relative w-10 h-10 md:w-12 md:h-12 bg-gold-500 rounded-lg flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform">
                            <span className="font-display font-bold text-navy-950 text-sm md:text-base">
                                CSMP
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-br from-gold-400 to-gold-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                            <span className="relative font-display font-bold text-navy-950 text-sm md:text-base">
                                CSMP
                            </span>
                        </div>
                        <div className="hidden sm:block">
                            <p className="font-display text-white text-sm md:text-base font-semibold leading-tight">
                                San Martín
                            </p>
                            <p className="text-gold-400 text-xs">de Porres</p>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-1 lg:gap-2">
                        {NAV_ITEMS.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => handleNavClick(item.id)}
                                className={`px-3 lg:px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${activeSection === item.id
                                        ? 'text-gold-400 bg-gold-500/10'
                                        : 'text-gray-300 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                {item.label}
                            </button>
                        ))}
                        <button
                            onClick={() => handleNavClick('contacto')}
                            className="ml-2 px-5 py-2 bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold rounded-lg transition-all duration-300 hover:scale-105"
                        >
                            Admisión
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden relative w-10 h-10 flex items-center justify-center"
                        aria-label="Toggle menu"
                    >
                        <div className="w-6 h-5 flex flex-col justify-between">
                            <span
                                className={`block h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
                                    }`}
                            />
                            <span
                                className={`block h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''
                                    }`}
                            />
                            <span
                                className={`block h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                                    }`}
                            />
                        </div>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        variants={mobileMenuVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="md:hidden bg-navy-950/98 backdrop-blur-md border-t border-white/10"
                    >
                        <motion.div
                            variants={staggerContainer}
                            initial="hidden"
                            animate="visible"
                            className="px-4 py-6 space-y-2"
                        >
                            {NAV_ITEMS.map((item) => (
                                <motion.button
                                    key={item.id}
                                    variants={staggerItem}
                                    onClick={() => handleNavClick(item.id)}
                                    className={`block w-full text-left px-4 py-3 rounded-lg text-base font-medium transition-colors ${activeSection === item.id
                                            ? 'text-gold-400 bg-gold-500/10'
                                            : 'text-gray-300 hover:text-white hover:bg-white/5'
                                        }`}
                                >
                                    {item.label}
                                </motion.button>
                            ))}
                            <motion.button
                                variants={staggerItem}
                                onClick={() => handleNavClick('contacto')}
                                className="w-full mt-4 px-4 py-3 bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold rounded-lg transition-colors"
                            >
                                Solicitar Admisión
                            </motion.button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
