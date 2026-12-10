'use client';

import { Icon } from '@iconify/react';
import { useLandingSection } from './landing-content';

function sanitizeWaNumber(phone?: string): string {
    if (!phone) return '62215550101';
    let clean = phone.replace(/[^0-9]/g, '');
    if (clean.startsWith('0')) {
        clean = '62' + clean.slice(1);
    }
    return clean || '62215550101';
}

export default function WhatsAppFloat() {
    const footer = useLandingSection('footer');
    const enrollment = useLandingSection('enrollment');

    const rawPhone = footer?.phone || enrollment?.whatsapp;
    const waNumber = sanitizeWaNumber(rawPhone);
    const displayLabel = footer?.phone || enrollment?.phone || waNumber;

    return (
        <a
            href={`https://wa.me/${waNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Hubungi kami via WhatsApp (${displayLabel})`}
            title={`WhatsApp: ${displayLabel}`}
            className="fixed right-5 bottom-5 z-50 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#20bd5a] focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
        >
            <Icon icon="mdi:whatsapp" className="text-3xl" />
        </a>
    );
}
