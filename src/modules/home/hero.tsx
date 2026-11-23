'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, PlayCircle, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatImageUrl } from '@/lib/image-url';

import { useLandingSection, useIsSectionActive } from './landing-content';

function hexToRgba(hex?: string, opacity: number = 80): string {
    if (!hex) return `rgba(15, 23, 42, ${opacity > 1 ? opacity / 100 : opacity})`;
    let clean = hex.replace('#', '');
    if (clean.length === 3) {
        clean = clean
            .split('')
            .map((c) => c + c)
            .join('');
    }
    const r = parseInt(clean.substring(0, 2), 16) || 0;
    const g = parseInt(clean.substring(2, 4), 16) || 0;
    const b = parseInt(clean.substring(4, 6), 16) || 0;
    const alpha = typeof opacity === 'number' ? (opacity > 1 ? opacity / 100 : opacity) : 0.8;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export default function Hero() {
    const isActive = useIsSectionActive('hero');
    const hero = useLandingSection('hero');
    const slides = hero.slides.map((item) => ({
        title: item.title,
        desc: item.desc,
        img: formatImageUrl(item.image),
    }));
    const total = Math.max(slides.length, 1);

    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % total);
        }, 6000);
        return () => clearInterval(timer);
    }, [total]);

    const slide = slides[current] ?? slides[0] ?? { title: '', desc: '', img: '' };

    const filterGradient = (hero as any).filterGradient ?? {
        color1: '#0f172a',
        opacity1: 90,
        color2: '#1e3a8a',
        opacity2: 45,
        angle: 90,
    };

    if (!isActive) return null;

    const gradientStyle = {
        background: `linear-gradient(${filterGradient.angle ?? 90}deg, ${hexToRgba(
            filterGradient.color1,
            filterGradient.opacity1 ?? 90,
        )}, ${hexToRgba(filterGradient.color2, filterGradient.opacity2 ?? 45)})`,
    };

    return (
        <section className="relative flex min-h-[85vh] items-center overflow-hidden bg-slate-950 text-white">
            {slides.map((s, i) =>
                s.img ? (
                    <div
                        key={i}
                        className={`absolute inset-0 transition-opacity duration-1000 ${i === current ? 'opacity-100' : 'opacity-0'}`}
                    >
                        <img src={s.img} alt="" className="h-full w-full object-cover opacity-30" />
                    </div>
                ) : null,
            )}
            {/* Custom Adjustable Gradient Overlay */}
            <div className="absolute inset-0 pointer-events-none" style={gradientStyle} />

            <div className="container relative z-10 mx-auto px-4 py-20">
                <div key={current} className="animate-fade-up max-w-3xl">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm font-medium backdrop-blur">
                        <Sparkles className="size-4" />
                        {hero.badge}
                    </span>
                    <h1 className="mt-6 font-heading text-4xl leading-[1.1] font-extrabold tracking-tight md:text-6xl">
                        {slide.title}
                    </h1>
                    <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
                        {slide.desc}
                    </p>
                    <div className="mt-9 flex flex-wrap gap-3">
                        <Button
                            size="lg"
                            nativeButton={false}
                            render={<Link href={hero.primaryCta.href} />}
                        >
                            {hero.primaryCta.label}
                            <ArrowRight className="size-4" />
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            className="text-foreground"
                            nativeButton={false}
                            render={<Link href={hero.secondaryCta.href} />}
                        >
                            <PlayCircle className="size-4" />
                            {hero.secondaryCta.label}
                        </Button>
                    </div>

                    <div className="mt-10 flex flex-wrap gap-8">
                        {hero.stats.map((stat) => (
                            <div key={stat.id ?? stat.label}>
                                <p className="font-heading text-2xl font-bold">{stat.value}</p>
                                <p className="text-sm text-slate-400">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2">
                {slides.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setCurrent(i)}
                        aria-label={`Slide ${i + 1}`}
                        className={`h-1.5 rounded-full transition-all ${
                            i === current ? 'bg-brand-gradient w-8' : 'w-2.5 bg-white/40'
                        }`}
                    />
                ))}
            </div>
        </section>
    );
}
