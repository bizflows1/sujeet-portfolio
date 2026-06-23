import { useEffect } from 'react';

export function useTextAnimations(isLoaded: boolean = true) {
    useEffect(() => {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (prefersReducedMotion) {
            document.querySelectorAll('[data-reveal]').forEach((el) => {
                (el as HTMLElement).style.opacity = '1';
                (el as HTMLElement).style.transform = 'none';
            });
            return;
        }

        if (!isLoaded) return;

        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    requestAnimationFrame(() => {
                        (entry.target as HTMLElement).classList.add('is-visible');
                    });
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.01, rootMargin: '50px' });

        const revealElements = document.querySelectorAll('[data-reveal]');

        revealElements.forEach((el) => {
            revealObserver.observe(el);
            // FAIL-SAFE: force visible if already near the top in case the observer misses it (Lenis scroll edge cases)
            setTimeout(() => {
                const rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight + 500) {
                    el.classList.add('is-visible');
                }
            }, 500);
        });

        const failSafeTimer = setTimeout(() => {
            revealElements.forEach(el => el.classList.add('is-visible'));
        }, 1000);

        return () => {
            revealObserver.disconnect();
            clearTimeout(failSafeTimer);
        };
    }, [isLoaded]);
}
