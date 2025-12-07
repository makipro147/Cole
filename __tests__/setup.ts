import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

// Cleanup after each test
afterEach(() => {
    cleanup();
});

// Mock Next.js modules
vi.mock('next/image', () => ({
    default: ({ src, alt, ...props }: { src: string; alt: string }) => {
        // eslint-disable-next-line @next/next/no-img-element
        return <img src={ src } alt = { alt } {...props
} />;
  },
}));

vi.mock('next/link', () => ({
    default: ({ children, href }: { children: React.ReactNode; href: string }) => {
        return <a href={ href }> { children } </a>;
    },
}));

// Mock Framer Motion
vi.mock('framer-motion', () => ({
    motion: {
        div: ({ children, ...props }: { children: React.ReactNode }) => <div { ...props } > { children } </div>,
    section: ({ children, ...props }: { children: React.ReactNode }) => <section { ...props } > { children } </section>,
    span: ({ children, ...props }: { children: React.ReactNode }) => <span { ...props } > { children } </span>,
    p: ({ children, ...props }: { children: React.ReactNode }) => <p { ...props } > { children } </p>,
    h1: ({ children, ...props }: { children: React.ReactNode }) => <h1 { ...props } > { children } </h1>,
    h2: ({ children, ...props }: { children: React.ReactNode }) => <h2 { ...props } > { children } </h2>,
    nav: ({ children, ...props }: { children: React.ReactNode }) => <nav { ...props } > { children } </nav>,
    ul: ({ children, ...props }: { children: React.ReactNode }) => <ul { ...props } > { children } </ul>,
    li: ({ children, ...props }: { children: React.ReactNode }) => <li { ...props } > { children } </li>,
    button: ({ children, ...props }: { children: React.ReactNode }) => <button { ...props } > { children } </button>,
    form: ({ children, ...props }: { children: React.ReactNode }) => <form { ...props } > { children } </form>,
    article: ({ children, ...props }: { children: React.ReactNode }) => <article { ...props } > { children } </article>,
    img: (props: Record<string, unknown>) => <img { ...props } />,
    },
    AnimatePresence: ({ children }: { children: React.ReactNode }) => <>{ children } </>,
  useScroll: () => ({ scrollYProgress: { get: () => 0 } }),
    useTransform: () => 0,
    useInView: () => true,
    useAnimation: () => ({ start: vi.fn(), stop: vi.fn() }),
}));

// Mock Supabase
vi.mock('@/lib/supabase/client', () => ({
    supabase: {
        from: vi.fn(() => ({
            select: vi.fn(() => ({
                eq: vi.fn(() => ({
                    single: vi.fn(() => Promise.resolve({ data: null, error: null })),
                    order: vi.fn(() => Promise.resolve({ data: [], error: null })),
                })),
                order: vi.fn(() => Promise.resolve({ data: [], error: null })),
            })),
            insert: vi.fn(() => Promise.resolve({ data: null, error: null })),
        })),
    },
}));

// Mock IntersectionObserver
class MockIntersectionObserver implements IntersectionObserver {
    readonly root: Element | null = null;
    readonly rootMargin: string = '';
    readonly thresholds: ReadonlyArray<number> = [];

    constructor(callback: IntersectionObserverCallback) {
        // Store callback if needed
        this.callback = callback;
    }

    private callback: IntersectionObserverCallback;

    observe(): void { }
    unobserve(): void { }
    disconnect(): void { }
    takeRecords(): IntersectionObserverEntry[] {
        return [];
    }
}

global.IntersectionObserver = MockIntersectionObserver;

// Mock ResizeObserver
class MockResizeObserver implements ResizeObserver {
    observe(): void { }
    unobserve(): void { }
    disconnect(): void { }
}

global.ResizeObserver = MockResizeObserver;

// Mock window.matchMedia
Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
    })),
});
