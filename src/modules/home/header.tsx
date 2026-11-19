'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AppLogo } from '@/components/app-logo';
import { useLandingSection } from './landing-content';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const pathname = usePathname();
    const footer = useLandingSection('footer');

    const contactHref = (footer as any)?.contactLink || '#kontak';

    const navItems = [
        { href: '/', label: 'Beranda' },
        { href: '#tentang', label: 'Tentang' },
        { href: '#program', label: 'Program' },
        { href: '#pengajar', label: 'Pengajar' },
        { href: contactHref, label: 'Kontak' },
    ];

    return (
        <header className="glass sticky top-0 z-50 border-b border-border/60">
            <div className="container mx-auto flex items-center justify-between px-4 py-3">
                {/* Logo Area - Enlarged */}
                <Link href="/" className="flex items-center gap-3 py-1">
                    <AppLogo size="lg" className="scale-105 origin-left" />
                </Link>

                {/* Desktop Nav - Shifted to Right, Masuk & Daftar Sekarang removed */}
                <nav className="hidden items-center gap-1.5 md:flex ml-auto">
                    {navItems.map((item) => {
                        const isInternalAnchor = item.href.startsWith('#');
                        return (
                            <Link
                                key={item.label}
                                href={item.href}
                                className={cn(
                                    'rounded-sm px-3.5 py-2 text-sm font-medium transition-colors',
                                    'text-muted-foreground hover:bg-accent/60 hover:text-foreground',
                                )}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                {/* Mobile Toggle */}
                <button
                    className="text-2xl text-foreground md:hidden"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="Buka menu"
                >
                    {isMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
                </button>
            </div>

            {/* Mobile Nav */}
            {isMenuOpen && (
                <nav className="animate-fade-in border-t border-border/60 bg-card px-4 py-4 md:hidden">
                    <div className="flex flex-col gap-1">
                        {navItems.map((item) => (
                            <Link
                                key={item.label}
                                href={item.href}
                                className="rounded-sm px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                </nav>
            )}
        </header>
    );
}
