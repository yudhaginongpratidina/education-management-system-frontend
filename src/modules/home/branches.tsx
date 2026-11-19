'use client';

import { Icon } from '@iconify/react';
import { useLandingSection, useIsSectionActive } from './landing-content';

export default function Branches() {
    const isActive = useIsSectionActive('branches');
    const raw = useLandingSection('branches') as any;

    if (!isActive) return null;

    const isObj = raw && typeof raw === 'object' && !Array.isArray(raw);
    const badge = isObj && raw.badge ? raw.badge : 'Cabang Kami';
    const title = isObj && raw.title ? raw.title : 'Empat cabang, satu standar kualitas';
    const subtitle =
        isObj && raw.subtitle
            ? raw.subtitle
            : 'Setiap cabang dikelola dengan kurikulum dan standar pengajaran yang sama.';
    const branches = isObj && Array.isArray(raw.items) ? raw.items : Array.isArray(raw) ? raw : [];

    return (
        <section className="bg-muted/40 py-20">
            <div className="container mx-auto px-4">
                <div className="mx-auto mb-12 max-w-2xl text-center">
                    <span className="text-primary mb-3 inline-block text-sm font-semibold tracking-wide uppercase">
                        {badge}
                    </span>
                    <h2 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
                        {title}
                    </h2>
                    {subtitle && <p className="mt-3 text-muted-foreground">{subtitle}</p>}
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    {branches.map((branch: any) => (
                        <div
                            key={branch.id ?? branch.city}
                            className="rounded-sm border border-border/60 bg-card p-6 shadow-card transition-colors hover:border-primary/30"
                        >
                            <div className="mb-4 flex items-start gap-4">
                                <div className="bg-brand-gradient-soft text-primary flex size-11 shrink-0 items-center justify-center rounded-sm">
                                    <Icon
                                        icon="mdi:office-building-marker-outline"
                                        className="text-2xl"
                                    />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-heading text-lg font-semibold">
                                        {branch.city}
                                    </h3>
                                    <p className="text-sm text-muted-foreground">
                                        {branch.address}
                                    </p>
                                    <p className="text-sm text-muted-foreground">{branch.hours}</p>
                                </div>
                            </div>

                            <div className="mb-4 flex flex-wrap gap-2">
                                {(branch.programs || '')
                                    .split(',')
                                    .map((p: string) => p.trim())
                                    .filter(Boolean)
                                    .map((program: string) => (
                                        <span
                                            key={program}
                                            className="bg-primary/10 text-primary rounded-full px-2.5 py-1 text-xs font-medium"
                                        >
                                            {program}
                                        </span>
                                    ))}
                            </div>

                            <div className="flex flex-wrap items-center gap-4 border-t border-border/60 pt-4 text-sm">
                                {branch.phone && (
                                    <div className="flex items-center gap-1.5 text-muted-foreground">
                                        <Icon icon="mdi:phone-outline" className="text-primary" />
                                        <span>{branch.phone}</span>
                                    </div>
                                )}
                                {branch.wa && (
                                    <a
                                        href={`https://wa.me/${branch.wa}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-primary hover:underline flex items-center gap-1.5 font-medium"
                                    >
                                        <Icon
                                            icon="mdi:whatsapp"
                                            className="text-success text-base"
                                        />
                                        <span>WhatsApp Cabang</span>
                                    </a>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
