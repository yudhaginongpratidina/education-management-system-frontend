'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Icon } from '@iconify/react';

import { cn } from '@/lib/utils';
import { http } from '@/lib/http';
import { parseAxiosError } from '@/lib/parse-axios-error';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/toast';
import { Card, CardContent } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';

import { initialContent, type LandingContent } from './data';
import {
    AboutEditor,
    FacilitiesEditor,
    FeaturesEditor,
    HeroEditor,
    MethodEditor,
    ProgramsEditor,
    ResultsEditor,
    ScheduleEditor,
    TrainersEditor,
    TrustEditor,
    WhyUsEditor,
} from './sections-content';
import {
    ArticlesEditor,
    BranchesEditor,
    EnrollmentEditor,
    FaqEditor,
    FooterEditor,
    PricingEditor,
    TestimonialsEditor,
} from './sections-engage';

const SECTION_KEYS: (keyof LandingContent)[] = [
    'hero',
    'trust',
    'features',
    'whyUs',
    'about',
    'programs',
    'method',
    'schedule',
    'results',
    'facilities',
    'trainers',
    'pricing',
    'testimonials',
    'branches',
    'faqs',
    'articles',
    'enrollment',
    'footer',
];

type SectionKey =
    | 'overview'
    | 'hero'
    | 'trust'
    | 'features'
    | 'whyUs'
    | 'about'
    | 'programs'
    | 'method'
    | 'schedule'
    | 'results'
    | 'facilities'
    | 'trainers'
    | 'pricing'
    | 'testimonials'
    | 'branches'
    | 'faq'
    | 'articles'
    | 'enrollment'
    | 'footer';

const nav: { key: SectionKey; label: string; icon: string; group: string }[] = [
    { key: 'overview', label: 'Ringkasan', icon: 'mdi:view-dashboard-outline', group: 'Umum' },
    { key: 'hero', label: 'Hero / Banner', icon: 'mdi:image-outline', group: 'Umum' },
    { key: 'trust', label: 'Bar Kepercayaan', icon: 'mdi:shield-check-outline', group: 'Umum' },
    { key: 'features', label: 'Fitur Utama', icon: 'mdi:star-outline', group: 'Umum' },
    { key: 'whyUs', label: 'Keunggulan Kami', icon: 'mdi:thumb-up-outline', group: 'Umum' },
    { key: 'about', label: 'Tentang Kami', icon: 'mdi:information-outline', group: 'Umum' },
    { key: 'programs', label: 'Program Belajar', icon: 'mdi:book-open-variant', group: 'Konten' },
    { key: 'method', label: 'Metode Belajar', icon: 'mdi:map-marker-path', group: 'Konten' },
    { key: 'schedule', label: 'Jadwal Kelas', icon: 'mdi:calendar-clock-outline', group: 'Konten' },
    {
        key: 'results',
        label: 'Hasil Belajar',
        icon: 'mdi:chart-bell-curve-cumulative',
        group: 'Konten',
    },
    { key: 'facilities', label: 'Fasilitas', icon: 'mdi:office-building-outline', group: 'Konten' },
    { key: 'trainers', label: 'Tim Pengajar', icon: 'mdi:account-school-outline', group: 'Konten' },
    { key: 'pricing', label: 'Paket & Harga', icon: 'mdi:tag-outline', group: 'Penawaran' },
    {
        key: 'testimonials',
        label: 'Testimoni',
        icon: 'mdi:comment-quote-outline',
        group: 'Penawaran',
    },
    { key: 'branches', label: 'Cabang', icon: 'mdi:map-marker-outline', group: 'Perusahaan' },
    { key: 'faq', label: 'FAQ', icon: 'mdi:help-circle-outline', group: 'Perusahaan' },
    {
        key: 'articles',
        label: 'Artikel & Tips',
        icon: 'mdi:newspaper-variant-outline',
        group: 'Perusahaan',
    },
    {
        key: 'enrollment',
        label: 'Pendaftaran',
        icon: 'mdi:account-plus-outline',
        group: 'Perusahaan',
    },
    { key: 'footer', label: 'Footer', icon: 'mdi:page-layout-footer', group: 'Perusahaan' },
];

const overviewRows: {
    key: SectionKey;
    label: string;
    description: string;
    count: (content: LandingContent) => string;
}[] = [
    {
        key: 'hero',
        label: 'Hero / Banner',
        description: 'Judul, tombol, slider, filter gradien',
        count: (c) =>
            `${c.hero?.slides?.length ?? 0} slide · ${c.hero?.stats?.length ?? 0} statistik`,
    },
    {
        key: 'trust',
        label: 'Bar Kepercayaan',
        description: 'Poin singkat di bawah hero',
        count: (c) => `${c.trust?.length ?? 0} poin`,
    },
    {
        key: 'features',
        label: 'Fitur Utama',
        description: 'Fitur utama sistem bimbel',
        count: (c) => `${c.features?.length ?? 0} fitur`,
    },
    {
        key: 'whyUs',
        label: 'Keunggulan Kami',
        description: 'Poin alasan memilih bimbel',
        count: (c) => `${c.whyUs?.items?.length ?? 0} keunggulan`,
    },
    {
        key: 'about',
        label: 'Tentang Kami',
        description: 'Cerita dan linimasa',
        count: (c) => `${c.about?.milestones?.length ?? 0} linimasa`,
    },
    {
        key: 'programs',
        label: 'Program Belajar',
        description: 'Daftar program',
        count: (c) =>
            `${Array.isArray(c.programs) ? c.programs.length : (c.programs?.items?.length ?? c.programs?.courses?.length ?? 0)} program`,
    },
    {
        key: 'method',
        label: 'Metode Belajar',
        description: 'Langkah proses belajar',
        count: (c) =>
            `${Array.isArray(c.method) ? c.method.length : (c.method?.steps?.length ?? 0)} langkah`,
    },
    {
        key: 'schedule',
        label: 'Jadwal Kelas',
        description: 'Tabel jadwal',
        count: (c) =>
            `${Array.isArray(c.schedule) ? c.schedule.length : (c.schedule?.items?.length ?? 0)} baris`,
    },
    {
        key: 'results',
        label: 'Hasil Belajar',
        description: 'Statistik grafik dan capaian',
        count: (c) =>
            `${c.results?.stats?.length ?? 0} capaian · ${c.results?.subjects?.length ?? 0} grafik`,
    },
    {
        key: 'facilities',
        label: 'Fasilitas',
        description: 'Sarana cabang',
        count: (c) =>
            `${Array.isArray(c.facilities) ? c.facilities.length : (c.facilities?.items?.length ?? 0)} fasilitas`,
    },
    {
        key: 'trainers',
        label: 'Tim Pengajar',
        description: 'Headline tim pengajar',
        count: () => `Tampil dinamis dari data Guru`,
    },
    {
        key: 'pricing',
        label: 'Paket & Harga',
        description: 'Paket dan potongan',
        count: (c) => `${c.pricing?.plans?.length ?? 0} paket`,
    },
    {
        key: 'testimonials',
        label: 'Testimoni',
        description: 'Cerita siswa & orang tua',
        count: (c) => `${Array.isArray(c.testimonials) ? c.testimonials.length : 0} testimoni`,
    },
    {
        key: 'branches',
        label: 'Cabang',
        description: 'Lokasi dan kontak',
        count: (c) => `${Array.isArray(c.branches) ? c.branches.length : 0} cabang`,
    },
    {
        key: 'faq',
        label: 'FAQ',
        description: 'Pertanyaan umum',
        count: (c) => `${Array.isArray(c.faqs) ? c.faqs.length : 0} pertanyaan`,
    },
    {
        key: 'articles',
        label: 'Artikel & Tips',
        description: 'Konten bacaan & tautan',
        count: (c) => `${Array.isArray(c.articles) ? c.articles.length : 0} artikel`,
    },
    {
        key: 'enrollment',
        label: 'Pendaftaran',
        description: 'Alur daftar & kontak WhatsApp',
        count: (c) => `${c.enrollment?.steps?.length ?? 0} langkah`,
    },
    {
        key: 'footer',
        label: 'Footer',
        description: 'Identitas, medsos & kontak',
        count: (c) => `${c.footer?.socials?.length ?? 0} sosial`,
    },
];

export function LandingCms() {
    const [content, setContent] = useState<LandingContent>(initialContent);
    const [activeSections, setActiveSections] = useState<Record<string, boolean>>({});
    const [active, setActive] = useState<SectionKey>('overview');
    const [hydrated, setHydrated] = useState(false);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        let mounted = true;
        http.get('/landing/content')
            .then((response) => {
                if (!mounted) return;
                const data = response.data?.data ?? {};
                const { _activeSections, ...rest } = data;
                setContent({ ...initialContent, ...rest });
                if (_activeSections && typeof _activeSections === 'object') {
                    setActiveSections(_activeSections);
                }
            })
            .catch((error) => {
                const { message } = parseAxiosError(error);
                toast.add({ title: 'Gagal memuat konten', type: 'error', description: message });
            })
            .finally(() => {
                if (mounted) setHydrated(true);
            });
        return () => {
            mounted = false;
        };
    }, []);

    const toggleSectionActive = (key: string, enabled: boolean) => {
        setActiveSections((prev) => ({ ...prev, [key]: enabled }));
    };

    const save = async () => {
        setSaving(true);
        try {
            const sections = SECTION_KEYS.map((key) => {
                const is_active = activeSections[key] !== false;
                return { key, content: content[key], is_active };
            });
            const response = await http.put('/landing/sections', { sections });
            toast.add({
                title: 'Tersimpan',
                type: 'success',
                description: response.data.message ?? 'Perubahan landing page disimpan.',
            });
        } catch (error) {
            const { message } = parseAxiosError(error);
            toast.add({ title: 'Gagal menyimpan', type: 'error', description: message });
        } finally {
            setSaving(false);
        }
    };

    const reset = async () => {
        try {
            await http.post('/landing/sections/reset');
            setContent(initialContent);
            setActiveSections({});
            toast.add({
                title: 'Direset',
                type: 'info',
                description: 'Konten dikembalikan ke pengaturan awal.',
            });
        } catch (error) {
            const { message } = parseAxiosError(error);
            toast.add({ title: 'Gagal reset', type: 'error', description: message });
        }
    };

    const groups = useMemo(() => {
        const map = new Map<string, typeof nav>();
        nav.forEach((item) => {
            const list = map.get(item.group) ?? [];
            list.push(item);
            map.set(item.group, list);
        });
        return Array.from(map.entries());
    }, []);

    const activeLabel = nav.find((item) => item.key === active)?.label ?? 'Ringkasan';
    const currentSectionKey = active === 'faq' ? 'faqs' : active;
    const isCurrentActive = activeSections[currentSectionKey] !== false;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2">
                        <span className="bg-brand-gradient text-primary-foreground flex size-9 items-center justify-center rounded-sm shadow-brand">
                            <Icon icon="mdi:monitor-dashboard" className="text-xl" />
                        </span>
                        <h1 className="font-heading text-2xl font-bold tracking-tight">
                            Landing Page CMS
                        </h1>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Atur konten dan aktifkan/nonaktifkan bagian yang tampil di landing page.
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <Button
                        variant="outline"
                        nativeButton={false}
                        render={<Link href="/" target="_blank" rel="noopener noreferrer" />}
                    >
                        <Icon icon="mdi:open-in-new" />
                        Pratinjau
                    </Button>
                    <Button onClick={save} disabled={saving}>
                        <Icon icon="mdi:content-save-outline" />
                        {saving ? 'Menyimpan...' : 'Simpan'}
                    </Button>
                </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
                {/* Nav */}
                <aside className="lg:sticky lg:top-6 lg:self-start">
                    <div className="flex gap-1 overflow-x-auto rounded-sm border border-border/70 bg-card p-2 shadow-card lg:flex-col lg:overflow-visible">
                        {groups.map(([group, items]) => (
                            <div key={group} className="contents lg:block">
                                <p className="hidden px-2.5 pt-3 pb-1 text-[0.6875rem] font-semibold tracking-wider text-muted-foreground uppercase lg:block">
                                    {group}
                                </p>
                                {items.map((item) => {
                                    const secKey = item.key === 'faq' ? 'faqs' : item.key;
                                    const secEnabled =
                                        item.key === 'overview' || activeSections[secKey] !== false;
                                    return (
                                        <button
                                            key={item.key}
                                            type="button"
                                            onClick={() => setActive(item.key)}
                                            className={cn(
                                                'flex shrink-0 items-center justify-between gap-2.5 rounded-sm px-2.5 py-2 text-sm font-medium whitespace-nowrap transition-colors lg:w-full',
                                                active === item.key
                                                    ? 'bg-accent text-accent-foreground'
                                                    : 'text-muted-foreground hover:bg-accent/50 hover:text-foreground',
                                            )}
                                        >
                                            <span className="flex items-center gap-2.5">
                                                <Icon icon={item.icon} className="text-lg" />
                                                {item.label}
                                            </span>
                                            {item.key !== 'overview' && (
                                                <span
                                                    className={cn(
                                                        'size-2 rounded-full shrink-0',
                                                        secEnabled
                                                            ? 'bg-success'
                                                            : 'bg-muted-foreground/30',
                                                    )}
                                                    title={secEnabled ? 'Aktif' : 'Disembunyikan'}
                                                />
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        ))}
                    </div>
                </aside>

                {/* Panel */}
                <Card className="overflow-visible">
                    <CardContent className="pt-5">
                        {!hydrated ? (
                            <div className="py-10 text-center text-sm text-muted-foreground">
                                Memuat konten...
                            </div>
                        ) : active === 'overview' ? (
                            <Overview
                                content={content}
                                activeSections={activeSections}
                                onEdit={setActive}
                                onToggleSection={toggleSectionActive}
                            />
                        ) : (
                            <div className="space-y-6">
                                {/* Section Visibility Toggle Bar */}
                                <div className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-border/70 bg-card/60 p-3 shadow-xs">
                                    <div className="flex items-center gap-2.5">
                                        <Switch
                                            id={`toggle-${currentSectionKey}`}
                                            checked={isCurrentActive}
                                            onCheckedChange={(checked) =>
                                                toggleSectionActive(currentSectionKey, checked)
                                            }
                                        />
                                        <div>
                                            <label
                                                htmlFor={`toggle-${currentSectionKey}`}
                                                className="text-sm font-semibold cursor-pointer"
                                            >
                                                Tampilkan bagian &quot;{activeLabel}&quot; di
                                                Landing Page
                                            </label>
                                            <p className="text-xs text-muted-foreground">
                                                {isCurrentActive
                                                    ? 'Bagian ini sedang aktif dan dapat dilihat oleh publik.'
                                                    : 'Bagian ini sedang disembunyikan dari landing page.'}
                                            </p>
                                        </div>
                                    </div>
                                    <span
                                        className={cn(
                                            'rounded-full px-2.5 py-0.5 text-xs font-medium',
                                            isCurrentActive
                                                ? 'bg-success/15 text-success'
                                                : 'bg-muted text-muted-foreground',
                                        )}
                                    >
                                        {isCurrentActive ? 'Aktif' : 'Disembunyikan'}
                                    </span>
                                </div>

                                {active === 'hero' && (
                                    <HeroEditor
                                        value={content.hero}
                                        onChange={(hero) => setContent({ ...content, hero })}
                                    />
                                )}
                                {active === 'trust' && (
                                    <TrustEditor
                                        value={content.trust}
                                        onChange={(trust) => setContent({ ...content, trust })}
                                    />
                                )}
                                {active === 'features' && (
                                    <FeaturesEditor
                                        value={content.features}
                                        onChange={(features) =>
                                            setContent({ ...content, features })
                                        }
                                    />
                                )}
                                {active === 'whyUs' && (
                                    <WhyUsEditor
                                        value={content.whyUs}
                                        onChange={(whyUs) => setContent({ ...content, whyUs })}
                                    />
                                )}
                                {active === 'about' && (
                                    <AboutEditor
                                        value={content.about}
                                        onChange={(about) => setContent({ ...content, about })}
                                    />
                                )}
                                {active === 'programs' && (
                                    <ProgramsEditor
                                        value={content.programs}
                                        onChange={(programs) =>
                                            setContent({ ...content, programs })
                                        }
                                    />
                                )}
                                {active === 'method' && (
                                    <MethodEditor
                                        value={content.method}
                                        onChange={(method) => setContent({ ...content, method })}
                                    />
                                )}
                                {active === 'schedule' && (
                                    <ScheduleEditor
                                        value={content.schedule}
                                        onChange={(schedule) =>
                                            setContent({ ...content, schedule })
                                        }
                                    />
                                )}
                                {active === 'results' && (
                                    <ResultsEditor
                                        value={content.results}
                                        onChange={(results) => setContent({ ...content, results })}
                                    />
                                )}
                                {active === 'facilities' && (
                                    <FacilitiesEditor
                                        value={content.facilities}
                                        onChange={(facilities) =>
                                            setContent({ ...content, facilities })
                                        }
                                    />
                                )}
                                {active === 'trainers' && (
                                    <TrainersEditor
                                        value={content.trainers}
                                        onChange={(trainers) =>
                                            setContent({ ...content, trainers })
                                        }
                                    />
                                )}
                                {active === 'pricing' && (
                                    <PricingEditor
                                        value={content.pricing}
                                        onChange={(pricing) => setContent({ ...content, pricing })}
                                    />
                                )}
                                {active === 'testimonials' && (
                                    <TestimonialsEditor
                                        value={content.testimonials}
                                        onChange={(testimonials) =>
                                            setContent({ ...content, testimonials })
                                        }
                                    />
                                )}
                                {active === 'branches' && (
                                    <BranchesEditor
                                        value={content.branches}
                                        onChange={(branches) =>
                                            setContent({ ...content, branches })
                                        }
                                    />
                                )}
                                {active === 'faq' && (
                                    <FaqEditor
                                        value={content.faqs}
                                        onChange={(faqs) => setContent({ ...content, faqs })}
                                    />
                                )}
                                {active === 'articles' && (
                                    <ArticlesEditor
                                        value={content.articles}
                                        onChange={(articles) =>
                                            setContent({ ...content, articles })
                                        }
                                    />
                                )}
                                {active === 'enrollment' && (
                                    <EnrollmentEditor
                                        value={content.enrollment}
                                        onChange={(enrollment) =>
                                            setContent({ ...content, enrollment })
                                        }
                                    />
                                )}
                                {active === 'footer' && (
                                    <FooterEditor
                                        value={content.footer}
                                        onChange={(footer) => setContent({ ...content, footer })}
                                    />
                                )}

                                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-2">
                                    <p className="text-sm text-muted-foreground">
                                        Mengedit:{' '}
                                        <span className="font-medium text-foreground">
                                            {activeLabel}
                                        </span>
                                    </p>
                                    <div className="flex gap-2">
                                        <Button variant="outline" onClick={reset}>
                                            <Icon icon="mdi:restore" />
                                            Reset
                                        </Button>
                                        <Button onClick={save} disabled={saving}>
                                            <Icon icon="mdi:content-save-outline" />
                                            {saving ? 'Menyimpan...' : 'Simpan'}
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

function Overview({
    content,
    activeSections,
    onEdit,
    onToggleSection,
}: {
    content: LandingContent;
    activeSections: Record<string, boolean>;
    onEdit: (key: SectionKey) => void;
    onToggleSection: (key: string, enabled: boolean) => void;
}) {
    const activeCount = overviewRows.filter((r) => {
        const secKey = r.key === 'faq' ? 'faqs' : r.key;
        return activeSections[secKey] !== false;
    }).length;

    return (
        <div className="space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border/60 pb-4">
                <div>
                    <h2 className="font-heading text-lg font-semibold">Ringkasan Konten</h2>
                    <p className="text-sm text-muted-foreground">
                        Klik salah satu bagian untuk mulai mengedit atau gunakan tombol toggle untuk
                        mengatur visibilitas.
                    </p>
                </div>
                <span className="bg-success/12 text-success inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium">
                    <Icon icon="mdi:check-circle-outline" />
                    {activeCount} dari {overviewRows.length} bagian aktif
                </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {overviewRows.map((row) => {
                    const navItem = nav.find((n) => n.key === row.key);
                    const secKey = row.key === 'faq' ? 'faqs' : row.key;
                    const isEnabled = activeSections[secKey] !== false;

                    return (
                        <div
                            key={row.key}
                            className={cn(
                                'group flex flex-col justify-between rounded-sm border p-4 text-left shadow-card transition-all',
                                isEnabled
                                    ? 'border-border/70 bg-card hover:border-primary/40 hover:-translate-y-0.5 hover:shadow-soft'
                                    : 'border-border/40 bg-muted/20 opacity-75',
                            )}
                        >
                            <div>
                                <div className="mb-3 flex items-center justify-between">
                                    <span className="bg-brand-gradient-soft text-primary flex size-9 items-center justify-center rounded-sm">
                                        <Icon
                                            icon={navItem?.icon ?? 'mdi:file-outline'}
                                            className="text-lg"
                                        />
                                    </span>
                                    <div className="flex items-center gap-2">
                                        <Switch
                                            checked={isEnabled}
                                            onCheckedChange={(checked) =>
                                                onToggleSection(secKey, checked)
                                            }
                                        />
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => onEdit(row.key)}
                                    className="text-left w-full cursor-pointer"
                                >
                                    <p className="font-heading text-sm font-semibold flex items-center justify-between">
                                        {row.label}
                                        <Icon
                                            icon="mdi:arrow-top-right"
                                            className="text-muted-foreground group-hover:text-primary transition-colors text-xs"
                                        />
                                    </p>
                                    <p className="mt-0.5 text-xs text-muted-foreground">
                                        {row.description}
                                    </p>
                                </button>
                            </div>
                            <p className="text-primary mt-3 text-xs font-medium">
                                {row.count(content)}
                            </p>
                        </div>
                    );
                })}
            </div>

            <div className="bg-brand-gradient-soft flex items-start gap-3 rounded-sm p-4">
                <Icon icon="mdi:information-outline" className="text-primary mt-0.5 text-lg" />
                <p className="text-sm text-muted-foreground">
                    Setiap perubahan konten dan status visibilitas disimpan ke backend melalui
                    tombol Simpan, lalu langsung diaplikasikan ke halaman publik. Gunakan Reset
                    untuk mengembalikan ke pengaturan default.
                </p>
            </div>
        </div>
    );
}
