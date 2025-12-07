import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ContactoSection } from '@/components/sections/ContactoSection';

describe('ContactoSection', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('renders the section header', () => {
        render(<ContactoSection />);

        expect(screen.getByText('Solicita Información')).toBeInTheDocument();
        expect(screen.getByText('Contáctanos')).toBeInTheDocument();
    });

    it('renders contact information', () => {
        render(<ContactoSection />);

        expect(screen.getByText('Ubicación')).toBeInTheDocument();
        expect(screen.getByText('Teléfono')).toBeInTheDocument();
        expect(screen.getByText('Correo')).toBeInTheDocument();
    });

    it('renders WhatsApp CTA', () => {
        render(<ContactoSection />);

        expect(screen.getByText('WhatsApp Directo')).toBeInTheDocument();
    });

    it('renders the admission form', () => {
        render(<ContactoSection />);

        expect(screen.getByText('Formulario de Admisión')).toBeInTheDocument();
        expect(screen.getByLabelText(/Nombre del padre/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Correo electrónico/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Teléfono/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Nombre del estudiante/i)).toBeInTheDocument();
    });

    it('has correct section id for navigation', () => {
        render(<ContactoSection />);

        const section = document.getElementById('contacto');
        expect(section).toBeInTheDocument();
    });

    it('displays address information', () => {
        render(<ContactoSection />);

        expect(screen.getByText(/El Porvenir/i)).toBeInTheDocument();
        expect(screen.getByText(/Trujillo/i)).toBeInTheDocument();
    });
});
