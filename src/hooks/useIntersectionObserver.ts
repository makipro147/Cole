'use client';

import { useState, useEffect, useRef, type RefObject } from 'react';

interface UseIntersectionObserverOptions {
    threshold?: number | number[];
    root?: Element | null;
    rootMargin?: string;
    freezeOnceVisible?: boolean;
}

interface UseIntersectionObserverResult {
    ref: RefObject<HTMLElement | null>;
    isIntersecting: boolean;
    entry?: IntersectionObserverEntry;
}

export function useIntersectionObserver(
    options: UseIntersectionObserverOptions = {}
): UseIntersectionObserverResult {
    const {
        threshold = 0,
        root = null,
        rootMargin = '0px',
        freezeOnceVisible = true,
    } = options;

    const ref = useRef<HTMLElement>(null);
    const [entry, setEntry] = useState<IntersectionObserverEntry>();
    const [isIntersecting, setIsIntersecting] = useState(false);
    const frozen = useRef(false);

    useEffect(() => {
        const element = ref.current;

        if (!element || (freezeOnceVisible && frozen.current)) {
            return;
        }

        const observer = new IntersectionObserver(
            ([observerEntry]) => {
                setEntry(observerEntry);
                setIsIntersecting(observerEntry.isIntersecting);

                if (freezeOnceVisible && observerEntry.isIntersecting) {
                    frozen.current = true;
                    observer.unobserve(element);
                }
            },
            { threshold, root, rootMargin }
        );

        observer.observe(element);

        return () => {
            observer.unobserve(element);
        };
    }, [threshold, root, rootMargin, freezeOnceVisible]);

    return { ref, isIntersecting, entry };
}

// Hook for multiple elements
export function useIntersectionObserverMultiple(
    elements: (HTMLElement | null)[],
    options: UseIntersectionObserverOptions = {}
): Map<HTMLElement, boolean> {
    const {
        threshold = 0,
        root = null,
        rootMargin = '0px',
    } = options;

    const [visibilityMap, setVisibilityMap] = useState<Map<HTMLElement, boolean>>(new Map());

    useEffect(() => {
        const validElements = elements.filter((el): el is HTMLElement => el !== null);

        if (validElements.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                setVisibilityMap((prev) => {
                    const next = new Map(prev);
                    entries.forEach((entry) => {
                        next.set(entry.target as HTMLElement, entry.isIntersecting);
                    });
                    return next;
                });
            },
            { threshold, root, rootMargin }
        );

        validElements.forEach((el) => observer.observe(el));

        return () => {
            validElements.forEach((el) => observer.unobserve(el));
        };
    }, [elements, threshold, root, rootMargin]);

    return visibilityMap;
}
