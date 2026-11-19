'use client';

import { Icon } from '@iconify/react';

import { useLandingSection, useIsSectionActive } from './landing-content';

export default function FeaturesOverview() {
    const isActive = useIsSectionActive('features');
    const features = useLandingSection('features');

    if (!isActive) return null;

    return (
        <section className="bg-background py-20">
            <div className="container mx-auto px-4">
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {features.map((feature) => (
                        <div
                            key={feature.id ?? feature.title}
                            className="group hover:border-primary/30 rounded-sm border border-border/60 bg-card p-6 shadow-card transition-all hover:-translate-y-1 hover:shadow-soft"
                        >
                            <div className="bg-brand-gradient-soft text-primary mb-5 flex size-12 items-center justify-center rounded-sm">
                                <Icon icon={feature.icon} className="text-2xl" />
                            </div>
                            <h3 className="font-heading mb-2 text-lg font-semibold">
                                {feature.title}
                            </h3>
                            <p className="text-sm leading-relaxed text-muted-foreground">
                                {feature.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
