import { useEffect, useRef } from 'react';

/**
 * Custom neon-lime cursor with a trailing dot and magnetic effect.
 * The large ring follows sluggishly (lerp), the dot snaps instantly.
 */
const CustomCursor = () => {
    const ringRef = useRef(null);
    const dotRef = useRef(null);
    const pos = useRef({ x: -100, y: -100 });
    const ring = useRef({ x: -100, y: -100 });
    const rafId = useRef(null);
    const hovering = useRef(false);

    useEffect(() => {
        const onMove = (e) => {
            pos.current = { x: e.clientX, y: e.clientY };
            if (dotRef.current) {
                dotRef.current.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
            }
        };

        const onEnter = () => { hovering.current = true; };
        const onLeave = () => { hovering.current = false; };

        const lerp = (a, b, t) => a + (b - a) * t;

        const animate = () => {
            ring.current.x = lerp(ring.current.x, pos.current.x, 0.1);
            ring.current.y = lerp(ring.current.y, pos.current.y, 0.1);

            if (ringRef.current) {
                const scale = hovering.current ? 1.8 : 1;
                ringRef.current.style.transform = `translate(${ring.current.x - 20}px, ${ring.current.y - 20}px) scale(${scale})`;
            }
            rafId.current = requestAnimationFrame(animate);
        };

        // Add listeners to all interactive elements
        const interactives = document.querySelectorAll('a, button, [data-hover]');
        interactives.forEach(el => {
            el.addEventListener('mouseenter', onEnter);
            el.addEventListener('mouseleave', onLeave);
        });

        window.addEventListener('mousemove', onMove);
        rafId.current = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener('mousemove', onMove);
            cancelAnimationFrame(rafId.current);
        };
    }, []);

    return (
        <>
            {/* Ring (slow follower) */}
            <div
                ref={ringRef}
                style={{
                    position: 'fixed',
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    border: '1.5px solid var(--accent)',
                    pointerEvents: 'none',
                    zIndex: 9999,
                    top: 0,
                    left: 0,
                    transition: 'transform 0s, opacity 0.3s',
                    opacity: 0.7,
                    mixBlendMode: 'difference',
                }}
            />
            {/* Dot (instant) */}
            <div
                ref={dotRef}
                style={{
                    position: 'fixed',
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: 'var(--accent)',
                    pointerEvents: 'none',
                    zIndex: 9999,
                    top: 0,
                    left: 0,
                    transition: 'transform 0.05s',
                }}
            />
            <style>{`body { cursor: none !important; } a, button { cursor: none !important; }`}</style>
        </>
    );
};

export default CustomCursor;
