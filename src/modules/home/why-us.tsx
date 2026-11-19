'use client';

import { Icon } from '@iconify/react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useLandingSection, useIsSectionActive } from './landing-content';

export default function WhyUs() {
    const isActive = useIsSectionActive('whyUs');
    const whyUs = useLandingSection('whyUs') as any;

    if (!isActive) return null;

    const heading = whyUs?.heading || 'Kenapa memilih Bimbel Cerdas?';
    const description =
        whyUs?.description ||
        'Kami menghadirkan pengalaman belajar yang personal, terukur, dan menyenangkan untuk hasil yang nyata.';
    const buttonText = whyUs?.buttonText || 'Selengkapnya';
    const buttonHref = whyUs?.buttonHref || '/about';
    const items = whyUs?.items || [];

    return (
        <section className="bg-background py-20">
            <div className="container mx-auto px-4">
                <div className="grid gap-6 lg:grid-cols-3">
                    <div className="bg-brand-gradient flex flex-col justify-between rounded-sm p-8 text-primary-foreground shadow-brand">
                        <div>
                            <h3 className="font-heading mb-4 text-2xl font-bold">{heading}</h3>
                            <p className="text-primary-foreground/85">{description}</p>
                        </div>
                        <Button
                            variant="secondary"
                            className="mt-6 w-fit bg-white/15 text-primary-foreground hover:bg-white/25"
                            nativeButton={false}
                            render={<Link href={buttonHref} />}
                        >
                            {buttonText}
                        </Button>
                    </div>
                    <div className="grid gap-6 md:grid-cols-3 lg:col-span-2">
                        {items.map((item: any) => (
                            <div
                                key={item.id ?? item.title}
                                className="hover:border-primary/30 rounded-sm border border-border/60 bg-card p-6 shadow-card transition-all hover:-translate-y-1 hover:shadow-soft"
                            >
                                <div className="bg-brand-gradient-soft text-primary mb-4 flex size-12 items-center justify-center rounded-sm">
                                    <Icon
                                        icon={item.icon || 'mdi:star-outline'}
                                        className="text-2xl"
                                    />
                                </div>
                                <h4 className="font-heading mb-2 font-semibold">{item.title}</h4>
                                <p className="text-sm leading-relaxed text-muted-foreground">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
