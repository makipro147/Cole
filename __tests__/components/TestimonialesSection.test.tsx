import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TestimonialesSection } from '@/components/sections/TestimonialesSection';

describe('TestimonialesSection', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('renders the section header', () => {
        render(<TestimonialesSection />);

        expect(screen.getByText('Testimonios')).toBeInTheDocument();
        expect(screen.getByText('Lo que dicen de nosotros')).toBeInTheDocument();
    });

    it('renders testimonial cards', () => {
        render(<TestimonialesSection />);

        // Check for testimonial names
        expect(screen.getByText('María Elena Rodríguez')).toBeInTheDocument();
        expect(screen.getByText('Carlos Mendoza Vega')).toBeInTheDocument();
        expect(screen.getByText('Ana Lucía Torres')).toBeInTheDocument();
    });

    it('displays testimonial roles', () => {
        render(<TestimonialesSection />);

        expect(screen.getAllByText('Padre de familia').length).toBeGreaterThan(0);
        expect(screen.getByText('Egresada 2023')).toBeInTheDocument();
    });

    it('shows testimonial quotes', () => {
        render(<TestimonialesSection />);

        expect(
            screen.getByText(/Mi hijo ha desarrollado una pasión/i)
        ).toBeInTheDocument();
    });

    it('has correct section id for navigation', () => {
        render(<TestimonialesSection />);

        const section = document.getElementById('testimoniales');
        expect(section).toBeInTheDocument();
    });

    it('renders star ratings', () => {
        render(<TestimonialesSection />);

        // Check that star rating elements exist (SVG stars)
        const stars = document.querySelectorAll('svg');
        expect(stars.length).toBeGreaterThan(0);
    });
});
