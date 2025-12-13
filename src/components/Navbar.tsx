'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const toggleMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };

    return (
        <>
            {/* Hamburger toggle (visible on mobile) */}
            <div className="menu-toggle" onClick={toggleMenu}>☰</div>

            {/* Mobile navigation menu */}
            <ul className={`mobile-nav ${mobileMenuOpen ? 'show active' : ''}`} id="mobileMenu">
                <li><Link href="#home" onClick={() => setMobileMenuOpen(false)}>Home</Link></li>
                <li><Link href="#about" onClick={() => setMobileMenuOpen(false)}>About Us</Link></li>
                <li><Link href="#services" onClick={() => setMobileMenuOpen(false)}>Services</Link></li>
                <li><Link href="#gallery" onClick={() => setMobileMenuOpen(false)}>Gallery</Link></li>
                <li><Link href="#testimonials" onClick={() => setMobileMenuOpen(false)}>Testimonials</Link></li>
                <li><Link href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact Us</Link></li>
                <li>
                    <Link href="#contact" className="btn btn-primary" onClick={() => setMobileMenuOpen(false)}>Book Appointment</Link>
                </li>
            </ul>

            <header>
                <nav className="navbar">
                    <div className="logo">
                        <Link href="/" className="logo">
                            <img src="/assets/images/logo.svg" alt="Spawell Logo" />
                        </Link>
                    </div>
                    <ul className="nav-links">
                        <li><Link href="#home">Home</Link></li>
                        <li><Link href="#about">About Us</Link></li>
                        <li><Link href="#services">Services</Link></li>
                        <li><Link href="#gallery">Gallery</Link></li>
                        <li><Link href="#testimonials">Testimonials</Link></li>
                        <li><Link href="#contact">Contact Us</Link></li>
                    </ul>
                    <Link href="#contact" className="nav-btn desktop-only">Book Appointment</Link>
                </nav>
            </header>
        </>
    );
}
