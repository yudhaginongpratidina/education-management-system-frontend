'use client';

import { Icon } from '@iconify/react';
import { formatImageUrl } from '@/lib/image-url';

import { useLandingSection, useIsSectionActive } from './landing-content';

export default function CoursesList() {
    const isActive = useIsSectionActive('programs');
    const raw = useLandingSection('programs') as any;

    if (!isActive) return null;

    const isObj = raw && typeof raw === 'object' && !Array.isArray(raw);
    const badge = isObj && raw.badge ? raw.badge : 'Program Belajar';
    const title = isObj && raw.title ? raw.title : 'Pilihan Program untuk Semua Jenjang';
    const subtitle =
        isObj && raw.subtitle
            ? raw.subtitle
            : 'Setiap program punya target, durasi, dan fokus materi yang berbeda. Pilih sesuai kebutuhan anak.';
    const courses = (
        isObj && Array.isArray(raw.items)
            ? raw.items
            : isObj && Array.isArray(raw.courses)
              ? raw.courses
              : Array.isArray(raw)
                ? raw
                : []
    ).filter((program: any) => program.published !== false);

    return (
        <section id="program" className="bg-background py-20 scroll-mt-20">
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

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {courses.map((course: any) => (
                        <div
                            key={course.id ?? course.title}
                            className="group hover:border-primary/30 flex flex-col overflow-hidden rounded-sm border border-border/60 bg-card shadow-card transition-all hover:-translate-y-1 hover:shadow-soft"
                        >
                            <div className="relative overflow-hidden">
                                <img
                                    src={formatImageUrl(course.image)}
                                    alt=""
                                    className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <span className="bg-brand-gradient absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-semibold text-primary-foreground">
                                    {course.level}
                                </span>
                            </div>
                            <div className="flex flex-1 flex-col p-6">
                                <h3 className="font-heading mb-3 text-lg font-semibold">
                                    {course.title}
                                </h3>
                                <ul className="mb-5 grid flex-1 grid-cols-2 gap-x-3 gap-y-2 text-sm text-muted-foreground">
                                    {(course.topics || []).map((topic: string) => (
                                        <li key={topic} className="flex items-start gap-1.5">
                                            <Icon
                                                icon="mdi:check-circle-outline"
                                                className="text-primary mt-0.5 shrink-0"
                                            />
                                            {topic}
                                        </li>
                                    ))}
                                </ul>
                                <div className="flex items-center justify-between border-t border-border/60 pt-4">
                                    <div className="text-xs text-muted-foreground">
                                        <p>{course.duration}</p>
                                        <p>{course.frequency}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs text-muted-foreground">mulai</p>
                                        <p className="text-primary font-heading font-bold">
                                            {course.price}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
