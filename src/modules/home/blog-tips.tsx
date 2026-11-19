'use client';

import Link from 'next/link';
import { ArrowRight, CalendarDays, Clock } from 'lucide-react';
import { formatImageUrl } from '@/lib/image-url';

import { useLandingSection, useIsSectionActive } from './landing-content';

export default function BlogTips() {
    const isActive = useIsSectionActive('articles');
    const raw = useLandingSection('articles') as any;

    if (!isActive) return null;

    const isObj = raw && typeof raw === 'object' && !Array.isArray(raw);
    const badge = isObj && raw.badge ? raw.badge : 'Bacaan';
    const title = isObj && raw.title ? raw.title : 'Tips belajar & kabar terbaru';
    const articles = isObj && Array.isArray(raw.items) ? raw.items : Array.isArray(raw) ? raw : [];

    return (
        <section className="bg-background py-20">
            <div className="container mx-auto px-4">
                <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
                    <div className="max-w-xl">
                        <span className="text-primary mb-3 inline-block text-sm font-semibold tracking-wide uppercase">
                            {badge}
                        </span>
                        <h2 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
                            {title}
                        </h2>
                    </div>
                    <Link
                        href="/about"
                        className="text-primary hover:text-primary/80 inline-flex items-center gap-1.5 text-sm font-semibold transition-colors"
                    >
                        Lihat semua artikel
                        <ArrowRight className="size-4" />
                    </Link>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                    {articles.map((article: any) => {
                        const href = article.link || '/about';
                        const isExternal = href.startsWith('http');

                        return (
                            <article
                                key={article.id ?? article.title}
                                className="group hover:border-primary/30 flex flex-col overflow-hidden rounded-sm border border-border/60 bg-card shadow-card transition-all hover:-translate-y-1 hover:shadow-soft"
                            >
                                <div className="relative overflow-hidden">
                                    <img
                                        src={formatImageUrl(article.image)}
                                        alt=""
                                        className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <span className="bg-brand-gradient absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-semibold text-primary-foreground">
                                        {article.category}
                                    </span>
                                </div>
                                <div className="flex flex-1 flex-col p-6">
                                    <h3 className="font-heading mb-2 text-lg leading-snug font-semibold">
                                        <a
                                            href={href}
                                            target={isExternal ? '_blank' : undefined}
                                            rel={isExternal ? 'noopener noreferrer' : undefined}
                                            className="hover:text-primary transition-colors"
                                        >
                                            {article.title}
                                        </a>
                                    </h3>
                                    <p className="mb-5 flex-1 text-sm leading-relaxed text-muted-foreground">
                                        {article.excerpt}
                                    </p>
                                    <div className="flex items-center gap-4 border-t border-border/60 pt-4 text-xs text-muted-foreground">
                                        <span className="inline-flex items-center gap-1.5">
                                            <CalendarDays className="size-3.5" />
                                            {article.date}
                                        </span>
                                        <span className="inline-flex items-center gap-1.5">
                                            <Clock className="size-3.5" />
                                            {article.read}
                                        </span>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
