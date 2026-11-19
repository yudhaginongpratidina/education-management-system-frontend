'use client';

import { Icon } from '@iconify/react';
import { useLandingSection, useIsSectionActive } from './landing-content';

export default function Facilities() {
    const isActive = useIsSectionActive('facilities');
    const raw = useLandingSection('facilities') as any;

    if (!isActive) return null;

    const isObj = raw && typeof raw === 'object' && !Array.isArray(raw);
    const badge = isObj && raw.badge ? raw.badge : 'Fasilitas';
    const title = isObj && raw.title ? raw.title : 'Belajar nyaman, orang tua tenang';
    const subtitle =
        isObj && raw.subtitle
            ? raw.subtitle
            : 'Kami memperhatikan hal-hal kecil yang membuat siswa betah dan fokus selama sesi belajar.';
    const facilities =
        isObj && Array.isArray(raw.items) ? raw.items : Array.isArray(raw) ? raw : [];

    return (
        <section className="bg-background py-20">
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

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {facilities.map((item: any) => (
                        <div
                            key={item.id ?? item.title}
                            className="flex gap-4 rounded-sm border border-border/60 bg-card p-5 shadow-card transition-colors hover:border-primary/30"
                        >
                            <div className="bg-brand-gradient-soft text-primary flex size-11 shrink-0 items-center justify-center rounded-sm">
                                <Icon icon={item.icon || 'mdi:star-outline'} className="text-2xl" />
                            </div>
                            <div>
                                <h3 className="font-heading mb-1 font-semibold">{item.title}</h3>
                                <p className="text-sm leading-relaxed text-muted-foreground">
                                    {item.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
