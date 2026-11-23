'use client';

import { Icon } from '@iconify/react';
import { Button } from '@/components/ui/button';

import { useLandingSection, useIsSectionActive } from './landing-content';

function sanitizeWaNumber(phone?: string): string {
    if (!phone) return '6281806701325';
    let clean = phone.replace(/[^0-9]/g, '');
    if (clean.startsWith('0')) {
        clean = '62' + clean.slice(1);
    }
    return clean || '6281806701325';
}

export default function Pricing() {
    const isActive = useIsSectionActive('pricing');
    const pricing = useLandingSection('pricing') as any;
    const footer = useLandingSection('footer');
    const enrollment = useLandingSection('enrollment');

    if (!isActive) return null;

    const plans = pricing?.plans || [];
    const discounts = pricing?.discounts || [];
    const badge = pricing?.badge || 'Paket Belajar';
    const title = pricing?.title || 'Harga jelas sejak awal';
    const subtitle =
        pricing?.subtitle ||
        'Tanpa biaya tersembunyi. Pilih paket, bayar bulanan, bisa berhenti kapan saja.';

    const waNumber = sanitizeWaNumber(enrollment?.whatsapp || footer?.phone);
    const brandName = footer?.brand || 'BANYAN';

    const getPlanWaUrl = (plan: any) => {
        const template = `Halo Admin ${brandName}, saya tertarik untuk mendaftar paket:

*Paket:* ${plan.name}
*Biaya:* ${plan.price}/bulan${plan.sessions ? `\n*Keterangan:* ${plan.sessions}` : ''}

Mohon informasi lebih lanjut mengenai pendaftaran dan jadwal belajarnya. Terima kasih!`;

        return `https://wa.me/${waNumber}?text=${encodeURIComponent(template)}`;
    };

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

                <div className="grid gap-6 md:grid-cols-3">
                    {plans.map((plan: any) => (
                        <div
                            key={plan.id ?? plan.name}
                            className={`relative flex flex-col rounded-sm border p-8 shadow-card transition-all hover:-translate-y-1 hover:shadow-soft ${
                                plan.featured
                                    ? 'border-primary/40 bg-card ring-2 ring-primary/20'
                                    : 'border-border/60 bg-card'
                            }`}
                        >
                            {plan.featured && (
                                <span className="bg-brand-gradient absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-xs font-semibold text-primary-foreground shadow-brand">
                                    Paling banyak dipilih
                                </span>
                            )}
                            <h3 className="font-heading text-lg font-semibold">{plan.name}</h3>
                            <p className="mt-1 min-h-10 text-sm text-muted-foreground">
                                {plan.desc}
                            </p>
                            <div className="mt-5">
                                <div className="flex items-end gap-1">
                                    <span className="font-heading text-3xl font-bold">
                                        {plan.price}
                                    </span>
                                    <span className="pb-1 text-sm text-muted-foreground">
                                        /bulan
                                    </span>
                                </div>
                                <p className="text-primary mt-1 text-xs font-semibold tracking-wide uppercase">
                                    {plan.sessions}
                                </p>
                            </div>
                            <ul className="mt-6 mb-8 flex-1 space-y-3 text-sm">
                                {(plan.features || []).map((feature: string) => (
                                    <li key={feature} className="flex items-start gap-2.5">
                                        <Icon
                                            icon="mdi:check-bold"
                                            className="text-primary mt-0.5 text-xs"
                                        />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                            <Button
                                variant={plan.featured ? 'default' : 'outline'}
                                className={`gap-2 ${plan.featured ? 'bg-brand-gradient shadow-brand' : ''}`}
                                nativeButton={false}
                                render={
                                    <a
                                        href={getPlanWaUrl(plan)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    />
                                }
                            >
                                <Icon icon="mdi:whatsapp" className="text-lg" />
                                <span>Daftar Paket Ini</span>
                            </Button>
                        </div>
                    ))}
                </div>

                {discounts.length > 0 && (
                    <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
                        {discounts.map((discount: string) => (
                            <div key={discount} className="flex items-center gap-2">
                                <span className="bg-success/15 text-success flex size-5 items-center justify-center rounded-full">
                                    <Icon icon="mdi:check" className="text-xs" />
                                </span>
                                <span>{discount}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
