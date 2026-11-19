'use client';

import { Icon } from '@iconify/react';
import { useLandingSection, useIsSectionActive } from './landing-content';

export default function Results() {
    const isActive = useIsSectionActive('results');
    const results = useLandingSection('results') as any;

    if (!isActive) return null;

    const badge = results?.badge || 'Hasil Belajar';
    const title = results?.title || 'Progres yang bisa diukur, bukan sekadar janji';
    const note =
        results?.note ||
        'Setiap siswa punya catatan nilai awal dan evaluasi berkala. Angka di bawah ini berasal dari rekap internal evaluasi semester ganjil 2025/2026.';
    const stats = results?.stats || [];
    const chartTitle = results?.chartTitle || 'Rata-rata kenaikan nilai';
    const chartSubtitle =
        results?.chartSubtitle || 'Selisih nilai evaluasi awal dan evaluasi ke-3.';
    const subjects = results?.subjects || [];
    const tipText =
        results?.tipText ||
        'Siswa yang mengikuti minimal 80% sesi menunjukkan kenaikan paling konsisten. Karena itu kehadiran menjadi salah satu hal yang kami pantau.';

    return (
        <section className="bg-background py-20">
            <div className="container mx-auto px-4">
                <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
                    <div>
                        <span className="text-primary mb-3 inline-block text-sm font-semibold tracking-wide uppercase">
                            {badge}
                        </span>
                        <h2 className="font-heading mb-4 text-3xl font-bold tracking-tight md:text-4xl">
                            {title}
                        </h2>
                        <p className="mb-8 leading-relaxed text-muted-foreground">{note}</p>

                        <div className="grid grid-cols-2 gap-5">
                            {stats.map((stat: any) => (
                                <div
                                    key={stat.id ?? stat.label}
                                    className="rounded-sm border border-border/60 bg-card p-5 shadow-card"
                                >
                                    <p className="font-heading text-primary text-3xl font-bold">
                                        {stat.value}
                                    </p>
                                    <p className="mt-1 text-sm font-medium">{stat.label}</p>
                                    <p className="text-xs text-muted-foreground">{stat.note}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-sm border border-border/60 bg-card p-6 shadow-card md:p-8">
                        <h3 className="font-heading mb-1 text-lg font-semibold">{chartTitle}</h3>
                        <p className="mb-6 text-sm text-muted-foreground">{chartSubtitle}</p>
                        <div className="space-y-5">
                            {subjects.map((subject: any) => (
                                <div key={subject.id ?? subject.name}>
                                    <div className="mb-1.5 flex items-center justify-between text-sm">
                                        <span className="font-medium">{subject.name}</span>
                                        <span className="text-primary font-semibold">
                                            +{subject.value}%
                                        </span>
                                    </div>
                                    <div className="h-2.5 overflow-hidden rounded-full bg-muted">
                                        <div
                                            className="bg-brand-gradient h-full rounded-full"
                                            style={{
                                                width: `${Math.min(100, (Number(subject.value) || 0) * 4)}%`,
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                        {tipText && (
                            <div className="bg-brand-gradient-soft mt-6 flex items-start gap-3 rounded-sm p-4">
                                <Icon
                                    icon="mdi:lightbulb-on-outline"
                                    className="text-primary mt-0.5 text-xl"
                                />
                                <p className="text-sm text-muted-foreground">{tipText}</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
