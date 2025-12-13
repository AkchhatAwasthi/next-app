'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';

function AnimatedText({ text, tag = 'h1', className = '' }: { text: string, tag?: 'h1' | 'h2', className?: string }) {
    const Tag = tag;
    const chars = text.split('');

    return (
        <Tag className={`animated-text ${className}`}>
            {chars.map((char, i) => (
                <span
                    key={i}
                    style={{
                        animation: 'fadeLetter 0.5s ease forwards',
                        animationDelay: `${i * 0.05}s`,
                        opacity: 0,
                        display: 'inline-block',
                        width: char === ' ' ? '0.2em' : 'auto'
                    }}
                >
                    {char}
                </span>
            ))}
        </Tag>
    );
}

export default function Hero() {
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.2 });

        const heroParas = document.querySelectorAll('.hero-animate p');
        heroParas.forEach((p, i) => {
            // @ts-ignore
            p.style.transitionDelay = `${i * 0.2}s`;
            observer.observe(p);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <section className="hero" id="home">
            <div className="hero-grid">
                <div className="hero-text">
                    <div className="hero-animate">
                        <p className="hero-tagline">Step into Spa Rituals — where tranquility meets transformation.</p>
                    </div>
                    <AnimatedText text="Experience The Art of True" tag="h1" />
                    <AnimatedText text="Rejuvenation" tag="h2" />
                    <div className="hero-animate">
                        <p>
                            At Spa Rituals, every moment is designed to help you unwind and rediscover your
                            natural harmony. From soothing massages and Ayurvedic therapies to advanced skincare treatments,
                            our goal is to bring you peace, renewal, and radiance — inside and out.
                        </p>
                    </div>
                    <div className="hero-buttons">
                        <Link href="#contact" className="hero-btn primary">Book An Appointment</Link>
                        <Link href="#services" className="hero-btn secondary">Explore Our Services →</Link>
                    </div>
                </div>
                <div className="hero-image">
                    <img src="/assets/images/spa-woman.png" alt="Spa Therapist" />
                </div>
            </div>
        </section>
    );
}
