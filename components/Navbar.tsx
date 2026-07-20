'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { getWhatsAppUrl } from '@/lib/whatsapp';

const navLinks = [
  { href: '#menu', label: 'Menú' },
  { href: '#galeria', label: 'Galería' },
  { href: '#ubicacion', label: 'Ubicación' },
  { href: '#contacto', label: 'Contacto' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleLinkClick = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-bone-50/95 backdrop-blur-sm shadow-[0_1px_0_0_theme(colors.bone.200)]'
          : 'bg-transparent'
      }`}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8"
        aria-label="Navegación principal"
      >
        {/* Logo */}
        <Link
          href="/"
          className={`font-heading text-2xl font-semibold tracking-tight ${
            isScrolled ? 'text-ink-900' : 'text-neutral-0'
          }`}
          aria-label="Café de Flores — Ir al inicio"
        >
          Café de Flores
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  isScrolled ? 'text-neutral-700 hover:text-walnut-700' : 'text-neutral-0 hover:text-neutral-200'
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden min-h-[44px] items-center rounded-full bg-walnut-700 px-6 py-2.5 text-sm font-semibold text-neutral-0 transition-colors hover:bg-walnut-500 md:inline-flex"
          id="navbar-cta"
        >
          Pedir ahora
        </a>

        {/* Mobile hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md md:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          <div className="relative h-5 w-6">
            <span
              className={`absolute left-0 h-0.5 w-6 transition-all duration-300 ${
                isScrolled ? 'bg-ink-900' : 'bg-neutral-0'
              } ${isOpen ? 'top-2.5 rotate-45' : 'top-0'}`}
            />
            <span
              className={`absolute left-0 top-2 h-0.5 w-6 transition-opacity duration-200 ${
                isScrolled ? 'bg-ink-900' : 'bg-neutral-0'
              } ${isOpen ? 'opacity-0' : 'opacity-100'}`}
            />
            <span
              className={`absolute left-0 h-0.5 w-6 transition-all duration-300 ${
                isScrolled ? 'bg-ink-900' : 'bg-neutral-0'
              } ${isOpen ? 'top-2.5 -rotate-45' : 'top-4'}`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile menu overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 top-0 z-40 bg-ink-900/40 backdrop-blur-sm md:hidden"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile menu panel */}
      <div
        id="mobile-menu"
        className={`fixed right-0 top-0 z-50 flex h-full w-[280px] flex-col bg-bone-50 px-6 pt-6 shadow-xl transition-transform duration-300 md:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación"
      >
        {/* Close button */}
        <button
          onClick={() => setIsOpen(false)}
          className="mb-8 ml-auto flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md"
          aria-label="Cerrar menú"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="text-ink-900"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <ul className="flex flex-col gap-2">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center rounded-md px-3 text-base font-medium text-ink-900 transition-colors hover:bg-bone-100"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 flex min-h-[44px] items-center justify-center rounded-full bg-walnut-700 px-6 py-3 text-base font-semibold text-neutral-0 transition-colors hover:bg-walnut-500"
          id="mobile-cta"
        >
          Pedir ahora
        </a>
      </div>
    </header>
  );
}
