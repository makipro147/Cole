import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { HeroSection } from '@/components/sections/HeroSection';

describe('HeroSection', () => {
    beforeEach(() => {
        // Reset mocks before each test
        vi.clearAllMocks();
    });

    it('renders the main title', () => {
        render(<HeroSection />);

        expect(screen.getByText('Colegio Particular')).toBeInTheDocument();
        expect(screen.getByText('San Martín de Porres')).toBeInTheDocument();
    });

    it('renders the subtitle/slogan', () => {
        render(<HeroSection />);

        expect(
            screen.getByText(/Formando líderes con valores para el futuro/i)
        ).toBeInTheDocument();
    });

    it('renders CTA buttons', () => {
        render(<HeroSection />);

        expect(screen.getByText('Solicitar Información')).toBeInTheDocument();
        expect(screen.getByText('Conocer Más')).toBeInTheDocument();
    });

    it('renders enrollment badge', () => {
        render(<HeroSection />);

        expect(screen.getByText('Matrículas Abiertas 2025')).toBeInTheDocument();
    });

    it('renders statistics section', () => {
        render(<HeroSection />);

        expect(screen.getByText('Años de experiencia')).toBeInTheDocument();
        expect(screen.getByText('Estudiantes')).toBeInTheDocument();
        expect(screen.getByText('Docentes')).toBeInTheDocument();
        expect(screen.getByText('Ingresantes')).toBeInTheDocument();
    });

    it('renders scroll indicator', () => {
        render(<HeroSection />);

        expect(screen.getByText('Descubre más')).toBeInTheDocument();
    });

    it('has correct section id for navigation', () => {
        render(<HeroSection />);

        const section = document.getElementById('hero');
        expect(section).toBeInTheDocument();
    });
});
