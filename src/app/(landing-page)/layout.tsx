import { Metadata } from 'next';
import { LandingContentProvider } from '@/modules/home/landing-content';
import WhatsAppFloat from '@/modules/home/whatsapp-float';

export const metadata: Metadata = {
    title: 'Home',
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <LandingContentProvider>
            {children}
            <WhatsAppFloat />
        </LandingContentProvider>
    );
}
