'use client';

import { motion } from 'framer-motion';
import { fadeInUp, defaultViewport } from '@/lib/animations';
import type { ReactNode } from 'react';

interface ScrollRevealProps {
    children: ReactNode;
    direction?: 'up' | 'down' | 'left' | 'right';
    delay?: number;
    duration?: number;
    className?: string;
    once?: boolean;
}

const getVariants = (direction: string, delay: number, duration: number) => {
    const directions = {
        up: { hidden: { y: 50 }, visible: { y: 0 } },
        down: { hidden: { y: -50 }, visible: { y: 0 } },
        left: { hidden: { x: -50 }, visible: { x: 0 } },
        right: { hidden: { x: 50 }, visible: { x: 0 } },
    };

    const dir = directions[direction as keyof typeof directions] || directions.up;

    return {
        hidden: {
            opacity: 0,
            ...dir.hidden,
        },
        visible: {
            opacity: 1,
            ...dir.visible,
            transition: {
                duration,
                delay,
                ease: [0.22, 1, 0.36, 1],
            },
        },
    };
};

export function ScrollReveal({
    children,
    direction = 'up',
    delay = 0,
    duration = 0.6,
    className = '',
    once = true,
}: ScrollRevealProps) {
    const variants = getVariants(direction, delay, duration);

    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once, margin: '-100px' }}
            variants={variants}
            className={className}
        >
            {children}
        </motion.div>
    );
}

// Simple fade in variant for quick use
export function FadeIn({
    children,
    delay = 0,
    className = '',
}: {
    children: ReactNode;
    delay?: number;
    className?: string;
}) {
    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            variants={{
                ...fadeInUp,
                visible: {
                    ...fadeInUp.visible,
                    transition: {
                        ...(fadeInUp.visible as { transition: object }).transition,
                        delay,
                    },
                },
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}
