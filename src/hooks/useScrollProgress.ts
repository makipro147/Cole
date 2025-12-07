'use client';

import { useState, useEffect } from 'react';

interface ScrollProgress {
    progress: number;
    activeSection: string;
    isScrolled: boolean;
}

const SECTIONS = [
    'hero',
    'historia',
    'propuesta',
    'galeria',
    'testimoniales',
    'niveles',
    'contacto',
];

export function useScrollProgress(): ScrollProgress {
    const [progress, setProgress] = useState(0);
    const [activeSection, setActiveSection] = useState('hero');
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollProgress = docHeight > 0 ? scrollTop / docHeight : 0;

            setProgress(Math.min(scrollProgress, 1));
            setIsScrolled(scrollTop > 50);

            // Determine active section
            const sectionElements = SECTIONS.map(id => document.getElementById(id));
            const viewportMiddle = scrollTop + window.innerHeight / 2;

            for (let i = sectionElements.length - 1; i >= 0; i--) {
                const section = sectionElements[i];
                if (section && section.offsetTop <= viewportMiddle) {
                    setActiveSection(SECTIONS[i]);
                    break;
                }
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // Initial call

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return { progress, activeSection, isScrolled };
}

export function scrollToSection(sectionId: string): void {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}
