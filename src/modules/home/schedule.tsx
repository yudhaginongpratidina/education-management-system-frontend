'use client';

import { Icon } from '@iconify/react';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';

import { useLandingSection, useIsSectionActive } from './landing-content';

export default function Schedule() {
    const isActive = useIsSectionActive('schedule');
    const raw = useLandingSection('schedule') as any;

    if (!isActive) return null;

    const isObj = raw && typeof raw === 'object' && !Array.isArray(raw);
    const badge = isObj && raw.badge ? raw.badge : 'Jadwal';
    const title = isObj && raw.title ? raw.title : 'Pilih waktu yang paling pas';
    const subtitle =
        isObj && raw.subtitle
            ? raw.subtitle
            : 'Tersedia sesi sore dan akhir pekan. Kelas baru dibuka setiap awal bulan.';
    const schedules = isObj && Array.isArray(raw.items) ? raw.items : Array.isArray(raw) ? raw : [];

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

                <div className="overflow-hidden rounded-sm border border-border/60 bg-card shadow-card">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Program</TableHead>
                                <TableHead>Hari</TableHead>
                                <TableHead>Jam</TableHead>
                                <TableHead>Jenis</TableHead>
                                <TableHead className="text-right">Kuota</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {schedules.map((row: any) => (
                                <TableRow key={row.id ?? row.program}>
                                    <TableCell className="font-medium">{row.program}</TableCell>
                                    <TableCell className="text-muted-foreground">
                                        {row.days}
                                    </TableCell>
                                    <TableCell className="text-muted-foreground tabular-nums">
                                        {row.time}
                                    </TableCell>
                                    <TableCell>
                                        <span className="bg-primary/10 text-primary rounded-full px-2.5 py-1 text-xs font-medium">
                                            {row.type}
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-right text-muted-foreground">
                                        {row.quota}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <Icon icon="mdi:information-outline" className="text-primary text-base" />
                        <span>Siswa privat dapat menentukan jadwal sendiri bersama tutor.</span>
                    </div>
                    <span>Semua waktu dalam WIB</span>
                </div>
            </div>
        </section>
    );
}
