'use client';

import { useRef, useEffect, useState } from 'react';

interface VideoBackgroundProps {
    src: string;
    poster?: string;
    className?: string;
    overlay?: boolean;
    overlayOpacity?: number;
}

export function VideoBackground({
    src,
    poster,
    className = '',
    overlay = true,
    overlayOpacity = 0.6,
}: VideoBackgroundProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const handleCanPlay = () => setIsLoaded(true);
        video.addEventListener('canplay', handleCanPlay);

        // Attempt to play
        video.play().catch(() => {
            // Autoplay might be blocked, that's okay
            console.log('Video autoplay was prevented');
        });

        return () => {
            video.removeEventListener('canplay', handleCanPlay);
        };
    }, []);

    return (
        <div className={`absolute inset-0 overflow-hidden ${className}`}>
            <video
                ref={videoRef}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                autoPlay
                muted
                loop
                playsInline
                poster={poster}
            >
                <source src={src} type="video/mp4" />
            </video>

            {overlay && (
                <div
                    className="absolute inset-0 bg-gradient-to-b from-navy-950/80 via-navy-950/60 to-navy-950/90"
                    style={{ opacity: overlayOpacity }}
                />
            )}
        </div>
    );
}

// Fallback component when video is not available
export function VideoBackgroundFallback({
    className = '',
    children,
}: {
    className?: string;
    children?: React.ReactNode;
}) {
    return (
        <div className={`absolute inset-0 ${className}`}>
            <div className="absolute inset-0 bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950" />
            <div className="absolute inset-0 opacity-20">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIwOS0xLjc5MS00LTQtNHMtNCAxLjc5MS00IDQgMS43OTEgNCA0IDQgNC0xLjc5MSA0LTR6bTAtMTBjMC0yLjIwOS0xLjc5MS00LTQtNHMtNCAxLjc5MS00IDQgMS43OTEgNCA0IDQgNC0xLjc5MSA0LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] bg-repeat" />
            </div>
            {children}
        </div>
    );
}
