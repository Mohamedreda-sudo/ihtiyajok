"use client";
import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
    const [isHovering, setIsHovering] = useState(false);
    const [cursorText, setCursorText] = useState("");

    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
    const smoothX = useSpring(cursorX, springConfig);
    const smoothY = useSpring(cursorY, springConfig);

    useEffect(() => {
        const moveCursor = (e: MouseEvent) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
        };

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const hoverable = target.closest('a') || target.closest('button') || target.closest('[data-cursor]');

            if (hoverable) {
                setIsHovering(true);
                const text = hoverable.getAttribute('data-cursor');
                setCursorText(text || "");
            } else {
                setIsHovering(false);
            }
        };

        window.addEventListener('mousemove', moveCursor);
        window.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            window.removeEventListener('mouseover', handleMouseOver);
        };
    }, [cursorX, cursorY]);

    return (
        <motion.div
            className="fixed top-0 left-0 z-50 pointer-events-none hidden md:flex items-center justify-center rounded-full border border-brand-text mix-blend-difference"
            style={{
                x: smoothX,
                y: smoothY,
                translateX: '-50%',
                translateY: '-50%',
                width: isHovering ? (cursorText ? 80 : 64) : 32,
                height: isHovering ? (cursorText ? 80 : 64) : 32,
                backgroundColor: isHovering ? 'var(--color-brand-bg)' : 'transparent',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
        >
            {isHovering && cursorText && (
                <span className="text-brand-text text-[10px] font-sans tracking-widest uppercase">{cursorText}</span>
            )}
        </motion.div>
    );
}
