'use client';

import Link from 'next/link';
import { Icon } from '@iconify/react';
import { Button } from '@/components/ui/button';

import { useLandingSection, useIsSectionActive } from './landing-content';

export default function EnrollmentCta() {
    const isActive = useIsSectionActive('enrollment');
    const enrollment = useLandingSection('enrollment') as any;

    if (!isActive) return null;

    const steps = enrollment?.steps || [];
    const badge = enrollment?.badge || 'Cara Mendaftar';
    const title = enrollment?.title || 'Mulai dalam empat langkah';
    const subtitle =
        enrollment?.subtitle ||
        'Tidak perlu langsung memutuskan. Coba dulu satu sesi gratis, lihat apakah cocok untuk anak Anda, baru lanjutkan.';

    return (
        <section id="kontak" className="bg-muted/40 py-20 scroll-mt-20">
            <div className="container mx-auto px-4">
                <div className="relative overflow-hidden rounded-sm border border-border/60 bg-card p-6 shadow-card md:p-10">
                    <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
                        <div>
                            <span className="text-primary mb-3 inline-block text-sm font-semibold tracking-wide uppercase">
                                {badge}
                            </span>
                            <h2 className="font-heading mb-4 text-3xl font-bold tracking-tight md:text-4xl">
                                {title}
                            </h2>
                            <p className="mb-8 leading-relaxed text-muted-foreground">{subtitle}</p>
                            <div className="flex flex-wrap gap-3">
                                <Button
                                    size="lg"
                                    nativeButton={false}
                                    render={<Link href="/contact" />}
                                >
                                    Coba Kelas Gratis
                                </Button>
                                {enrollment?.whatsapp && (
                                    <Button
                                        size="lg"
                                        variant="outline"
                                        nativeButton={false}
                                        render={
                                            <a
                                                href={`https://wa.me/${enrollment.whatsapp}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            />
                                        }
                                    >
                                        <Icon
                                            icon="mdi:whatsapp"
                                            className="text-lg text-success"
                                        />
                                        Tanya via WhatsApp
                                    </Button>
                                )}
                            </div>
                            {(enrollment?.hours || enrollment?.phone) && (
                                <p className="mt-4 text-sm text-muted-foreground">
                                    {[enrollment.hours, enrollment.phone]
                                        .filter(Boolean)
                                        .join(' · ')}
                                </p>
                            )}
                        </div>

                        <ol className="relative space-y-6 border-l border-dashed border-border pl-8">
                            {steps.map((step: any, index: number) => (
                                <li key={step.id ?? step.title} className="relative">
                                    <span className="bg-brand-gradient absolute -left-[2.85rem] flex size-8 items-center justify-center rounded-full text-xs font-bold text-primary-foreground shadow-brand">
                                        {index + 1}
                                    </span>
                                    <h3 className="font-heading font-semibold">{step.title}</h3>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        {step.desc}
                                    </p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
            </div>
        </section>
    );
}
