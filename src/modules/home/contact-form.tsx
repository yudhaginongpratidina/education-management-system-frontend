'use client';

import { useState } from 'react';
import { Icon } from '@iconify/react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useLandingSection } from './landing-content';

function sanitizeWaNumber(phone?: string): string {
    if (!phone) return '6281806701325';
    let clean = phone.replace(/[^0-9]/g, '');
    if (clean.startsWith('0')) {
        clean = '62' + clean.slice(1);
    }
    return clean || '6281806701325';
}

export default function ContactForm() {
    const footer = useLandingSection('footer');
    const enrollment = useLandingSection('enrollment');

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [subject, setSubject] = useState('');
    const [message, setMessage] = useState('');

    const waNumber = sanitizeWaNumber(enrollment?.whatsapp || footer?.phone);
    const displayPhone = footer?.phone || enrollment?.phone || '0818-0670-1325';
    const displayAddress =
        footer?.address ||
        'Jl. Griya Serpong Asri, Suradita, Kec. Cisauk, Kabupaten Tangerang, Banten 15343';
    const displayEmail = footer?.email || 'halo@banyanedu.id';
    const brandName = footer?.brand || 'BANYAN';

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const template = `Halo Admin ${brandName}, saya ingin mengirim pesan:

*Nama:* ${name.trim()}
*Email:* ${email.trim()}
*Subjek:* ${subject.trim()}

*Pesan:*
${message.trim()}`;

        const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(template)}`;

        const win = window.open(waUrl, '_blank', 'noopener,noreferrer');
        if (!win) {
            window.location.href = waUrl;
        }
    };

    const contactInfo = [
        {
            icon: 'mdi:map-marker-outline',
            title: 'Alamat',
            value: displayAddress,
            href: undefined,
        },
        {
            icon: 'mdi:whatsapp',
            title: 'WhatsApp',
            value: displayPhone,
            href: `https://wa.me/${waNumber}`,
        },
        {
            icon: 'mdi:email-outline',
            title: 'Email',
            value: displayEmail,
            href: `mailto:${displayEmail}`,
        },
    ];

    return (
        <section className="bg-background py-20">
            <div className="container mx-auto px-4">
                <div className="grid gap-10 lg:grid-cols-3">
                    {/* Contact Info */}
                    <div className="space-y-5">
                        {contactInfo.map((item) => {
                            const content = (
                                <div
                                    key={item.title}
                                    className="hover:border-primary/30 flex gap-4 rounded-sm border border-border/60 bg-card p-5 shadow-card transition-colors h-full"
                                >
                                    <div className="bg-brand-gradient-soft text-primary flex size-11 shrink-0 items-center justify-center rounded-sm">
                                        <Icon icon={item.icon} className="text-2xl" />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <h3 className="font-heading font-semibold text-foreground">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm text-muted-foreground mt-0.5 break-words">
                                            {item.value}
                                        </p>
                                    </div>
                                </div>
                            );

                            return item.href ? (
                                <a
                                    key={item.title}
                                    href={item.href}
                                    target={item.href.startsWith('http') ? '_blank' : undefined}
                                    rel={
                                        item.href.startsWith('http')
                                            ? 'noopener noreferrer'
                                            : undefined
                                    }
                                    className="block"
                                >
                                    {content}
                                </a>
                            ) : (
                                <div key={item.title}>{content}</div>
                            );
                        })}
                    </div>

                    {/* Form */}
                    <form
                        onSubmit={handleSubmit}
                        className="space-y-5 rounded-sm border border-border/60 bg-card p-6 shadow-card lg:col-span-2 lg:p-8"
                    >
                        <div className="grid gap-5 md:grid-cols-2">
                            <div className="space-y-2">
                                <label
                                    htmlFor="contact-name"
                                    className="text-sm font-medium text-foreground"
                                >
                                    Nama
                                </label>
                                <Input
                                    id="contact-name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Nama lengkap Anda"
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <label
                                    htmlFor="contact-email"
                                    className="text-sm font-medium text-foreground"
                                >
                                    Email
                                </label>
                                <Input
                                    id="contact-email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="nama@email.com"
                                    required
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label
                                htmlFor="contact-subject"
                                className="text-sm font-medium text-foreground"
                            >
                                Subjek
                            </label>
                            <Input
                                id="contact-subject"
                                value={subject}
                                onChange={(e) => setSubject(e.target.value)}
                                placeholder="Contoh: Info Pendaftaran / Konsultasi Program"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label
                                htmlFor="contact-message"
                                className="text-sm font-medium text-foreground"
                            >
                                Pesan
                            </label>
                            <Textarea
                                id="contact-message"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Tuliskan pesan atau pertanyaan Anda di sini..."
                                rows={5}
                                required
                            />
                        </div>
                        <Button type="submit" size="lg" className="w-full md:w-auto gap-2">
                            <Icon icon="mdi:whatsapp" className="text-xl" />
                            <span>Kirim Pesan ke WhatsApp</span>
                        </Button>
                    </form>
                </div>
            </div>
        </section>
    );
}
