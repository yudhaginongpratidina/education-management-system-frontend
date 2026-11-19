'use client';

import { Icon } from '@iconify/react';
import { useLandingSection, useIsSectionActive } from './landing-content';

export default function LearningMethod() {
    const isActive = useIsSectionActive('method');
    const raw = useLandingSection('method') as any;

    if (!isActive) return null;

    const isObj = raw && typeof raw === 'object' && !Array.isArray(raw);
    const badge = isObj && raw.badge ? raw.badge : 'Cara Kami Mengajar';
    const title = isObj && raw.title ? raw.title : 'Empat langkah yang terukur';
    const subtitle =
        isObj && raw.subtitle
            ? raw.subtitle
            : 'Bukan sekadar masuk kelas lalu pulang. Ada proses yang jelas dari awal sampai laporan belajar.';
    const steps = isObj && Array.isArray(raw.steps) ? raw.steps : Array.isArray(raw) ? raw : [];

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

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {steps.map((step: any, index: number) => (
                        <div
                            key={step.id ?? step.title}
                            className="relative rounded-sm border border-border/60 bg-card p-6 shadow-card"
                        >
                            <span className="font-heading absolute top-5 right-5 text-3xl font-bold text-muted-foreground/25">
                                {String(index + 1).padStart(2, '0')}
                            </span>
                            <div className="bg-brand-gradient-soft text-primary mb-5 flex size-12 items-center justify-center rounded-sm">
                                <Icon icon={step.icon || 'mdi:check-circle'} className="text-2xl" />
                            </div>
                            <h3 className="font-heading mb-1 text-lg font-semibold">
                                {step.title}
                            </h3>
                            <p className="text-primary mb-3 text-xs font-semibold tracking-wide uppercase">
                                {step.duration}
                            </p>
                            <p className="text-sm leading-relaxed text-muted-foreground">
                                {step.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
