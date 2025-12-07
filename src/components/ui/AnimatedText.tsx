'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { staggerContainer, letterAnimation } from '@/lib/animations';

interface AnimatedTextProps {
    text: string;
    className?: string;
    as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
    splitBy?: 'word' | 'character';
    delay?: number;
}

export function AnimatedText({
    text,
    className = '',
    as: Component = 'p',
    splitBy = 'word',
    delay = 0,
}: AnimatedTextProps) {
    const ref = useRef<HTMLElement>(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    const parts = splitBy === 'word' ? text.split(' ') : text.split('');
    const separator = splitBy === 'word' ? '\u00A0' : '';

    const MotionComponent = motion[Component] as typeof motion.p;

    return (
        <MotionComponent
            ref={ref}
            className={className}
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            style={{ display: 'flex', flexWrap: 'wrap' }}
        >
            {parts.map((part, index) => (
                <motion.span
                    key={index}
                    variants={{
                        hidden: { opacity: 0, y: 30 },
                        visible: {
                            opacity: 1,
                            y: 0,
                            transition: {
                                duration: 0.5,
                                delay: delay + index * 0.05,
                                ease: [0.22, 1, 0.36, 1],
                            },
                        },
                    }}
                    style={{ display: 'inline-block' }}
                >
                    {part}
                    {index < parts.length - 1 && separator}
                </motion.span>
            ))}
        </MotionComponent>
    );
}

// Animated counter for statistics
interface AnimatedCounterProps {
    target: number;
    duration?: number;
    suffix?: string;
    prefix?: string;
    className?: string;
}

export function AnimatedCounter({
    target,
    duration = 2,
    suffix = '',
    prefix = '',
    className = '',
}: AnimatedCounterProps) {
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: true, margin: '-50px' });
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!isInView) return;

        let startTime: number;
        let animationFrame: number;

        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);

            // Easing function
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            setCount(Math.floor(easeOutQuart * target));

            if (progress < 1) {
                animationFrame = requestAnimationFrame(animate);
            }
        };

        animationFrame = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(animationFrame);
    }, [isInView, target, duration]);

    return (
        <motion.span
            ref={ref}
            className={className}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, ease: 'easeOut' }}
        >
            {prefix}{count}{suffix}
        </motion.span>
    );
}

// Typewriter effect
interface TypewriterProps {
    text: string;
    speed?: number;
    className?: string;
    onComplete?: () => void;
}

export function Typewriter({
    text,
    speed = 50,
    className = '',
    onComplete,
}: TypewriterProps) {
    const [displayText, setDisplayText] = useState('');
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (!isInView) return;

        let index = 0;
        const interval = setInterval(() => {
            if (index <= text.length) {
                setDisplayText(text.slice(0, index));
                index++;
            } else {
                clearInterval(interval);
                onComplete?.();
            }
        }, speed);

        return () => clearInterval(interval);
    }, [isInView, text, speed, onComplete]);

    return (
        <span ref={ref} className={className}>
            {displayText}
            <span className="animate-pulse">|</span>
        </span>
    );
}
