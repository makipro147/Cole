'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { fadeInUp, staggerContainer, staggerItem } from '@/lib/animations';

const FOOTER_LINKS = [
    {
        title: 'Navegación',
        links: [
            { label: 'Inicio', href: '#hero' },
            { label: 'Nuestra Historia', href: '#historia' },
            { label: 'Propuesta Educativa', href: '#propuesta' },
            { label: 'Galería', href: '#galeria' },
        ],
    },
    {
        title: 'Información',
        links: [
            { label: 'Niveles Educativos', href: '#niveles' },
            { label: 'Testimonios', href: '#testimoniales' },
            { label: 'Admisión', href: '#contacto' },
            { label: 'Contacto', href: '#contacto' },
        ],
    },
];

const SOCIAL_LINKS = [
    {
        name: 'Facebook',
        href: '#',
        icon: (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.77,7.46H14.5v-1.9c0-.9.6-1.1,1-1.1h3V.5h-4.33C10.24.5,9.5,3.44,9.5,5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4Z" />
            </svg>
        ),
    },
    {
        name: 'Instagram',
        href: '#',
        icon: (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12,2.16c3.2,0,3.58,0,4.85.07,3.25.15,4.77,1.69,4.92,4.92.06,1.27.07,1.65.07,4.85s0,3.58-.07,4.85c-.15,3.23-1.66,4.77-4.92,4.92-1.27.06-1.64.07-4.85.07s-3.58,0-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.64-.07-4.85s0-3.58.07-4.85C2.38,3.92,3.9,2.38,7.15,2.23,8.42,2.18,8.8,2.16,12,2.16ZM12,0C8.74,0,8.33,0,7.05.07c-4.27.2-6.78,2.71-7,7C0,8.33,0,8.74,0,12s0,3.67.07,4.95c.2,4.27,2.71,6.78,7,7C8.33,24,8.74,24,12,24s3.67,0,4.95-.07c4.27-.2,6.78-2.71,7-7C24,15.67,24,15.26,24,12s0-3.67-.07-4.95c-.2-4.27-2.71-6.78-7-7C15.67,0,15.26,0,12,0Zm0,5.84A6.16,6.16,0,1,0,18.16,12,6.16,6.16,0,0,0,12,5.84ZM12,16a4,4,0,1,1,4-4A4,4,0,0,1,12,16ZM18.41,4.15a1.44,1.44,0,1,0,1.44,1.44A1.44,1.44,0,0,0,18.41,4.15Z" />
            </svg>
        ),
    },
    {
        name: 'YouTube',
        href: '#',
        icon: (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.5,6.19a3.02,3.02,0,0,0-2.12-2.14C19.5,3.5,12,3.5,12,3.5s-7.5,0-9.38.55A3.02,3.02,0,0,0,.5,6.19,31.68,31.68,0,0,0,0,12a31.68,31.68,0,0,0,.5,5.81,3.02,3.02,0,0,0,2.12,2.14c1.88.55,9.38.55,9.38.55s7.5,0,9.38-.55a3.02,3.02,0,0,0,2.12-2.14A31.68,31.68,0,0,0,24,12,31.68,31.68,0,0,0,23.5,6.19ZM9.54,15.57V8.43L15.82,12Z" />
            </svg>
        ),
    },
    {
        name: 'WhatsApp',
        href: 'https://wa.me/51944123456',
        icon: (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.47,14.38c-.29-.14-1.7-.84-1.96-.94s-.46-.14-.65.14-.75.94-.92,1.13-.34.21-.63.07a7.94,7.94,0,0,1-2.34-1.44,8.73,8.73,0,0,1-1.62-2.01c-.17-.29,0-.45.13-.59s.29-.34.43-.51a1.93,1.93,0,0,0,.29-.48.53.53,0,0,0,0-.51c-.07-.14-.65-1.56-.89-2.14s-.47-.49-.65-.49-.36,0-.55,0a1.06,1.06,0,0,0-.77.36,3.22,3.22,0,0,0-1,2.39,5.58,5.58,0,0,0,1.17,2.97,12.8,12.8,0,0,0,4.9,4.33,16.62,16.62,0,0,0,1.64.6,3.93,3.93,0,0,0,1.81.11,2.96,2.96,0,0,0,1.94-1.37,2.4,2.4,0,0,0,.17-1.37C17.93,14.52,17.75,14.45,17.47,14.38ZM12,21.5A9.5,9.5,0,0,1,3.67,6.62L4,6.19l-.38-1.42L2.5,1.5l3.35,1.08,1.38.45.43-.21A9.5,9.5,0,1,1,12,21.5ZM12,0A12,12,0,0,0,1.82,18.09L0,24l6.09-1.56A12,12,0,1,0,12,0Z" />
            </svg>
        ),
    },
];

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-navy-950 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Main Footer Content */}
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                    className="py-12 md:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12"
                >
                    {/* Logo & Info */}
                    <motion.div variants={staggerItem} className="lg:col-span-1">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center">
                                <span className="font-display font-bold text-navy-950">CSMP</span>
                            </div>
                            <div>
                                <p className="font-display text-white font-semibold">San Martín</p>
                                <p className="text-gold-400 text-sm">de Porres</p>
                            </div>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed mb-4">
                            Formando líderes con valores para el futuro. Más de 25 años
                            de excelencia educativa en El Porvenir, Trujillo.
                        </p>
                        <div className="flex gap-3">
                            {SOCIAL_LINKS.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 bg-white/5 hover:bg-gold-500 rounded-lg flex items-center justify-center text-gray-400 hover:text-navy-950 transition-all duration-300"
                                    aria-label={social.name}
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Navigation Links */}
                    {FOOTER_LINKS.map((section) => (
                        <motion.div key={section.title} variants={staggerItem}>
                            <h4 className="font-display font-semibold text-white mb-4">
                                {section.title}
                            </h4>
                            <ul className="space-y-2">
                                {section.links.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            className="text-gray-400 hover:text-gold-400 text-sm transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}

                    {/* Contact Info */}
                    <motion.div variants={staggerItem}>
                        <h4 className="font-display font-semibold text-white mb-4">
                            Contacto
                        </h4>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start gap-3 text-gray-400">
                                <svg className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <span>Av. Los Laureles 123, El Porvenir, Trujillo, La Libertad</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-400">
                                <svg className="w-5 h-5 text-gold-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                <a href="tel:+51944123456" className="hover:text-gold-400 transition-colors">
                                    +51 944 123 456
                                </a>
                            </li>
                            <li className="flex items-center gap-3 text-gray-400">
                                <svg className="w-5 h-5 text-gold-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                <a href="mailto:informes@csmp.edu.pe" className="hover:text-gold-400 transition-colors">
                                    informes@csmp.edu.pe
                                </a>
                            </li>
                            <li className="flex items-center gap-3 text-gray-400">
                                <svg className="w-5 h-5 text-gold-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span>Lun - Vie: 7:00 AM - 4:00 PM</span>
                            </li>
                        </ul>
                    </motion.div>
                </motion.div>

                {/* Bottom Bar */}
                <div className="py-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-gray-500 text-sm text-center md:text-left">
                        © {currentYear} Colegio Particular San Martín de Porres. Todos los derechos reservados.
                    </p>
                    <div className="flex items-center gap-6 text-sm text-gray-500">
                        <Link href="#" className="hover:text-gold-400 transition-colors">
                            Política de Privacidad
                        </Link>
                        <Link href="#" className="hover:text-gold-400 transition-colors">
                            Términos de Uso
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
