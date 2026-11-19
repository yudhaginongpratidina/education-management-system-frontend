'use client';

import { Icon } from '@iconify/react';
import { Button } from '@/components/ui/button';

import {
    AddButton,
    ImageField,
    ItemCard,
    PublishBadge,
    SectionHeader,
    StringListEditor,
    TextAreaField,
    TextField,
    ToggleField,
} from './fields';
import type {
    Facility,
    Feature,
    LandingContent,
    MethodStep,
    Milestone,
    Program,
    ScheduleRow,
    TrustItem,
    WhyUsContent,
    ResultsContent,
    TrainersContent,
} from './data';
import { uid } from './data';

type Updater<T> = (value: T) => void;

/* ---------------------------------- Hero ---------------------------------- */

export function HeroEditor({
    value,
    onChange,
}: {
    value: LandingContent['hero'];
    onChange: Updater<LandingContent['hero']>;
}) {
    return (
        <div className="animate-fade-in space-y-5">
            <SectionHeader
                title="Hero / Banner Utama"
                description="Bagian paling atas halaman. Menentukan kesan pertama pengunjung."
            />

            <TextField
                label="Teks badge"
                value={value.badge}
                onChange={(badge) => onChange({ ...value, badge })}
                placeholder="Bimbel modern untuk generasi cerdas"
            />

            <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-3 rounded-sm border border-border/70 bg-card p-4">
                    <p className="text-sm font-semibold">Tombol utama</p>
                    <TextField
                        label="Label"
                        value={value.primaryCta.label}
                        onChange={(label) =>
                            onChange({ ...value, primaryCta: { ...value.primaryCta, label } })
                        }
                    />
                    <TextField
                        label="Tautan"
                        value={value.primaryCta.href}
                        onChange={(href) =>
                            onChange({ ...value, primaryCta: { ...value.primaryCta, href } })
                        }
                        placeholder="/course"
                    />
                </div>
                <div className="space-y-3 rounded-sm border border-border/70 bg-card p-4">
                    <p className="text-sm font-semibold">Tombol sekunder</p>
                    <TextField
                        label="Label"
                        value={value.secondaryCta.label}
                        onChange={(label) =>
                            onChange({ ...value, secondaryCta: { ...value.secondaryCta, label } })
                        }
                    />
                    <TextField
                        label="Tautan"
                        value={value.secondaryCta.href}
                        onChange={(href) =>
                            onChange({ ...value, secondaryCta: { ...value.secondaryCta, href } })
                        }
                        placeholder="/contact"
                    />
                </div>
            </div>

            {/* Filter Gradient Adjustment */}
            <div className="space-y-4 rounded-sm border border-border/70 bg-card p-4 shadow-sm">
                <div>
                    <p className="text-sm font-semibold">Filter Gradien Banner (Overlay Warna)</p>
                    <p className="text-xs text-muted-foreground">
                        Atur dua warna hex, masing-masing dengan nilai opacity (0-100%), serta sudut
                        kemiringan gradien.
                    </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-3 rounded-sm border p-3 bg-muted/20">
                        <p className="text-xs font-semibold">Warna Hex 1</p>
                        <div className="flex items-center gap-2">
                            <input
                                type="color"
                                value={value.filterGradient?.color1 || '#0f172a'}
                                onChange={(e) =>
                                    onChange({
                                        ...value,
                                        filterGradient: {
                                            ...(value.filterGradient || {
                                                color1: '#0f172a',
                                                opacity1: 90,
                                                color2: '#1e3a8a',
                                                opacity2: 45,
                                                angle: 90,
                                            }),
                                            color1: e.target.value,
                                        },
                                    })
                                }
                                className="size-9 rounded-sm border cursor-pointer"
                            />
                            <TextField
                                value={value.filterGradient?.color1 || '#0f172a'}
                                onChange={(val) =>
                                    onChange({
                                        ...value,
                                        filterGradient: {
                                            ...(value.filterGradient || {
                                                color1: '#0f172a',
                                                opacity1: 90,
                                                color2: '#1e3a8a',
                                                opacity2: 45,
                                                angle: 90,
                                            }),
                                            color1: val,
                                        },
                                    })
                                }
                                className="flex-1 font-mono text-xs"
                                placeholder="#0f172a"
                            />
                        </div>
                        <div className="space-y-1">
                            <div className="flex justify-between text-xs">
                                <span>Opacity 1</span>
                                <span className="font-semibold">
                                    {value.filterGradient?.opacity1 ?? 90}%
                                </span>
                            </div>
                            <input
                                type="range"
                                min={0}
                                max={100}
                                value={value.filterGradient?.opacity1 ?? 90}
                                onChange={(e) =>
                                    onChange({
                                        ...value,
                                        filterGradient: {
                                            ...(value.filterGradient || {
                                                color1: '#0f172a',
                                                opacity1: 90,
                                                color2: '#1e3a8a',
                                                opacity2: 45,
                                                angle: 90,
                                            }),
                                            opacity1: Number(e.target.value),
                                        },
                                    })
                                }
                                className="w-full"
                            />
                        </div>
                    </div>

                    <div className="space-y-3 rounded-sm border p-3 bg-muted/20">
                        <p className="text-xs font-semibold">Warna Hex 2</p>
                        <div className="flex items-center gap-2">
                            <input
                                type="color"
                                value={value.filterGradient?.color2 || '#1e3a8a'}
                                onChange={(e) =>
                                    onChange({
                                        ...value,
                                        filterGradient: {
                                            ...(value.filterGradient || {
                                                color1: '#0f172a',
                                                opacity1: 90,
                                                color2: '#1e3a8a',
                                                opacity2: 45,
                                                angle: 90,
                                            }),
                                            color2: e.target.value,
                                        },
                                    })
                                }
                                className="size-9 rounded-sm border cursor-pointer"
                            />
                            <TextField
                                value={value.filterGradient?.color2 || '#1e3a8a'}
                                onChange={(val) =>
                                    onChange({
                                        ...value,
                                        filterGradient: {
                                            ...(value.filterGradient || {
                                                color1: '#0f172a',
                                                opacity1: 90,
                                                color2: '#1e3a8a',
                                                opacity2: 45,
                                                angle: 90,
                                            }),
                                            color2: val,
                                        },
                                    })
                                }
                                className="flex-1 font-mono text-xs"
                                placeholder="#1e3a8a"
                            />
                        </div>
                        <div className="space-y-1">
                            <div className="flex justify-between text-xs">
                                <span>Opacity 2</span>
                                <span className="font-semibold">
                                    {value.filterGradient?.opacity2 ?? 45}%
                                </span>
                            </div>
                            <input
                                type="range"
                                min={0}
                                max={100}
                                value={value.filterGradient?.opacity2 ?? 45}
                                onChange={(e) =>
                                    onChange({
                                        ...value,
                                        filterGradient: {
                                            ...(value.filterGradient || {
                                                color1: '#0f172a',
                                                opacity1: 90,
                                                color2: '#1e3a8a',
                                                opacity2: 45,
                                                angle: 90,
                                            }),
                                            opacity2: Number(e.target.value),
                                        },
                                    })
                                }
                                className="w-full"
                            />
                        </div>
                    </div>
                </div>

                <div className="space-y-1 pt-1">
                    <div className="flex justify-between text-xs">
                        <span className="font-semibold">Sudut Gradien (° derajat)</span>
                        <span className="font-semibold">{value.filterGradient?.angle ?? 90}°</span>
                    </div>
                    <input
                        type="range"
                        min={0}
                        max={360}
                        value={value.filterGradient?.angle ?? 90}
                        onChange={(e) =>
                            onChange({
                                ...value,
                                filterGradient: {
                                    ...(value.filterGradient || {
                                        color1: '#0f172a',
                                        opacity1: 90,
                                        color2: '#1e3a8a',
                                        opacity2: 45,
                                        angle: 90,
                                    }),
                                    angle: Number(e.target.value),
                                },
                            })
                        }
                        className="w-full"
                    />
                </div>
            </div>

            <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">Slider banner</p>
                    <AddButton
                        label="Tambah slide"
                        onClick={() =>
                            onChange({
                                ...value,
                                slides: [
                                    ...value.slides,
                                    { id: uid('slide'), title: 'Judul baru', desc: '', image: '' },
                                ],
                            })
                        }
                    />
                </div>
                {value.slides.map((slide, index) => (
                    <ItemCard
                        key={slide.id}
                        title={`Slide ${index + 1}`}
                        onRemove={
                            value.slides.length > 1
                                ? () =>
                                      onChange({
                                          ...value,
                                          slides: value.slides.filter((s) => s.id !== slide.id),
                                      })
                                : undefined
                        }
                    >
                        <TextField
                            label="Judul"
                            value={slide.title}
                            onChange={(title) =>
                                onChange({
                                    ...value,
                                    slides: value.slides.map((s) =>
                                        s.id === slide.id ? { ...s, title } : s,
                                    ),
                                })
                            }
                        />
                        <TextAreaField
                            label="Deskripsi"
                            value={slide.desc}
                            onChange={(desc) =>
                                onChange({
                                    ...value,
                                    slides: value.slides.map((s) =>
                                        s.id === slide.id ? { ...s, desc } : s,
                                    ),
                                })
                            }
                        />
                        <ImageField
                            label="Gambar latar"
                            value={slide.image}
                            onChange={(image) =>
                                onChange({
                                    ...value,
                                    slides: value.slides.map((s) =>
                                        s.id === slide.id ? { ...s, image } : s,
                                    ),
                                })
                            }
                        />
                    </ItemCard>
                ))}
            </div>

            <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">Statistik singkat</p>
                    <AddButton
                        label="Tambah statistik"
                        onClick={() =>
                            onChange({
                                ...value,
                                stats: [...value.stats, { id: uid('stat'), value: '0', label: '' }],
                            })
                        }
                    />
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                    {value.stats.map((stat) => (
                        <ItemCard
                            key={stat.id}
                            title={stat.label || 'Statistik'}
                            onRemove={() =>
                                onChange({
                                    ...value,
                                    stats: value.stats.filter((s) => s.id !== stat.id),
                                })
                            }
                        >
                            <TextField
                                label="Nilai"
                                value={stat.value}
                                onChange={(v) =>
                                    onChange({
                                        ...value,
                                        stats: value.stats.map((s) =>
                                            s.id === stat.id ? { ...s, value: v } : s,
                                        ),
                                    })
                                }
                            />
                            <TextField
                                label="Label"
                                value={stat.label}
                                onChange={(v) =>
                                    onChange({
                                        ...value,
                                        stats: value.stats.map((s) =>
                                            s.id === stat.id ? { ...s, label: v } : s,
                                        ),
                                    })
                                }
                            />
                        </ItemCard>
                    ))}
                </div>
            </div>
        </div>
    );
}

/* --------------------------------- Trust ---------------------------------- */

export function TrustEditor({
    value,
    onChange,
}: {
    value: TrustItem[];
    onChange: Updater<TrustItem[]>;
}) {
    return (
        <div className="animate-fade-in space-y-5">
            <SectionHeader
                title="Bar Kepercayaan"
                description="Empat poin singkat di bawah hero, misalnya izin resmi atau rating."
                action={
                    <AddButton
                        label="Tambah poin"
                        onClick={() =>
                            onChange([
                                ...value,
                                { id: uid('trust'), icon: 'mdi:check-circle-outline', label: '' },
                            ])
                        }
                    />
                }
            />
            <div className="grid gap-3 sm:grid-cols-2">
                {value.map((item) => (
                    <ItemCard
                        key={item.id}
                        title={item.label || 'Poin baru'}
                        onRemove={() => onChange(value.filter((t) => t.id !== item.id))}
                    >
                        <div className="flex items-center gap-3">
                            <span className="bg-brand-gradient-soft text-primary flex size-10 shrink-0 items-center justify-center rounded-sm">
                                <Icon icon={item.icon || 'mdi:check'} className="text-xl" />
                            </span>
                            <TextField
                                label="Ikon (mdi:...)"
                                value={item.icon}
                                onChange={(icon) =>
                                    onChange(
                                        value.map((t) => (t.id === item.id ? { ...t, icon } : t)),
                                    )
                                }
                                className="flex-1"
                            />
                        </div>
                        <TextField
                            label="Teks"
                            value={item.label}
                            onChange={(label) =>
                                onChange(value.map((t) => (t.id === item.id ? { ...t, label } : t)))
                            }
                        />
                    </ItemCard>
                ))}
            </div>
        </div>
    );
}

/* -------------------------------- Features -------------------------------- */

export function FeaturesEditor({
    value,
    onChange,
}: {
    value: Feature[];
    onChange: Updater<Feature[]>;
}) {
    return (
        <div className="animate-fade-in space-y-5">
            <SectionHeader
                title="Keunggulan"
                description="Alasan singkat mengapa orang tua memilih bimbel ini."
                action={
                    <AddButton
                        label="Tambah keunggulan"
                        onClick={() =>
                            onChange([
                                ...value,
                                { id: uid('feat'), icon: 'mdi:star-outline', title: '', desc: '' },
                            ])
                        }
                    />
                }
            />
            <div className="grid gap-3 md:grid-cols-2">
                {value.map((item, index) => (
                    <ItemCard
                        key={item.id}
                        title={`Keunggulan ${index + 1}`}
                        onRemove={() => onChange(value.filter((f) => f.id !== item.id))}
                    >
                        <div className="flex items-center gap-3">
                            <span className="bg-brand-gradient-soft text-primary flex size-10 shrink-0 items-center justify-center rounded-sm">
                                <Icon icon={item.icon || 'mdi:star'} className="text-xl" />
                            </span>
                            <TextField
                                label="Ikon"
                                value={item.icon}
                                onChange={(icon) =>
                                    onChange(
                                        value.map((f) => (f.id === item.id ? { ...f, icon } : f)),
                                    )
                                }
                                className="flex-1"
                            />
                        </div>
                        <TextField
                            label="Judul"
                            value={item.title}
                            onChange={(title) =>
                                onChange(value.map((f) => (f.id === item.id ? { ...f, title } : f)))
                            }
                        />
                        <TextAreaField
                            label="Deskripsi"
                            value={item.desc}
                            onChange={(desc) =>
                                onChange(value.map((f) => (f.id === item.id ? { ...f, desc } : f)))
                            }
                        />
                    </ItemCard>
                ))}
            </div>
        </div>
    );
}

/* --------------------------------- About ---------------------------------- */

export function AboutEditor({
    value,
    onChange,
}: {
    value: LandingContent['about'];
    onChange: Updater<LandingContent['about']>;
}) {
    const updateMilestone = (id: string, patch: Partial<Milestone>) =>
        onChange({
            ...value,
            milestones: value.milestones.map((m) => (m.id === id ? { ...m, ...patch } : m)),
        });

    return (
        <div className="animate-fade-in space-y-5">
            <SectionHeader
                title="Tentang Kami"
                description="Cerita brand, badge pengalaman, poin pembeda, dan linimasa perjalanan."
            />
            <div className="grid gap-3 sm:grid-cols-2">
                <TextField
                    label="Badge angka"
                    value={value.badgeYear}
                    onChange={(badgeYear) => onChange({ ...value, badgeYear })}
                    placeholder="12"
                />
                <TextField
                    label="Badge keterangan"
                    value={value.badgeLabel}
                    onChange={(badgeLabel) => onChange({ ...value, badgeLabel })}
                    placeholder="tahun menemani belajar"
                />
            </div>
            <TextField
                label="Judul"
                value={value.heading}
                onChange={(heading) => onChange({ ...value, heading })}
            />
            <TextAreaField
                label="Paragraf"
                value={value.paragraph}
                onChange={(paragraph) => onChange({ ...value, paragraph })}
                rows={4}
            />
            <ImageField
                label="Foto Tentang Kami"
                value={value.image ?? ''}
                onChange={(image) => onChange({ ...value, image })}
            />
            <StringListEditor
                label="Poin pembeda"
                values={value.points}
                onChange={(points) => onChange({ ...value, points })}
            />

            <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">Linimasa</p>
                    <AddButton
                        label="Tambah tahun"
                        onClick={() =>
                            onChange({
                                ...value,
                                milestones: [
                                    ...value.milestones,
                                    { id: uid('ms'), year: '', text: '' },
                                ],
                            })
                        }
                    />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                    {value.milestones.map((milestone) => (
                        <ItemCard
                            key={milestone.id}
                            title={milestone.year || 'Tahun baru'}
                            onRemove={() =>
                                onChange({
                                    ...value,
                                    milestones: value.milestones.filter(
                                        (m) => m.id !== milestone.id,
                                    ),
                                })
                            }
                        >
                            <TextField
                                label="Tahun"
                                value={milestone.year}
                                onChange={(year) => updateMilestone(milestone.id, { year })}
                            />
                            <TextAreaField
                                label="Keterangan"
                                value={milestone.text}
                                onChange={(text) => updateMilestone(milestone.id, { text })}
                            />
                        </ItemCard>
                    ))}
                </div>
            </div>
        </div>
    );
}

/* -------------------------------- Programs -------------------------------- */

export function ProgramsEditor({ value, onChange }: { value: any; onChange: Updater<any> }) {
    const isObj = value && !Array.isArray(value) && typeof value === 'object';
    const badge = isObj ? (value.badge ?? 'PROGRAM BELAJAR') : 'PROGRAM BELAJAR';
    const title = isObj
        ? (value.title ?? 'Enam program untuk semua jenjang')
        : 'Enam program untuk semua jenjang';
    const subtitle = isObj
        ? (value.subtitle ??
          'Setiap program punya target, durasi, dan fokus materi yang berbeda. Pilih sesuai kebutuhan anak.')
        : 'Setiap program punya target, durasi, dan fokus materi yang berbeda. Pilih sesuai kebutuhan anak.';
    const items: Program[] = Array.isArray(value) ? value : (value?.items ?? []);

    const commit = (b: string, t: string, s: string, it: Program[]) => {
        onChange({ badge: b, title: t, subtitle: s, items: it });
    };

    const update = (id: string, patch: Partial<Program>) =>
        commit(
            badge,
            title,
            subtitle,
            items.map((p) => (p.id === id ? { ...p, ...patch } : p)),
        );

    return (
        <div className="animate-fade-in space-y-5">
            <SectionHeader
                title="Program Belajar"
                description="Kelola teks judul dan daftar program belajar yang tampil di landing page."
                action={
                    <AddButton
                        label="Tambah program"
                        onClick={() =>
                            commit(badge, title, subtitle, [
                                {
                                    id: uid('prog'),
                                    title: '',
                                    level: '',
                                    price: '',
                                    duration: '',
                                    frequency: '',
                                    topics: [],
                                    image: '',
                                    published: true,
                                },
                                ...items,
                            ])
                        }
                    />
                }
            />

            {/* Header Text Editor */}
            <div className="space-y-3 rounded-sm border border-border/70 bg-card p-4 shadow-sm">
                <p className="text-sm font-semibold">Teks Judul & Deskripsi Section</p>
                <div className="grid gap-3 sm:grid-cols-2">
                    <TextField
                        label="Teks Badge"
                        value={badge}
                        onChange={(b) => commit(b, title, subtitle, items)}
                        placeholder="PROGRAM BELAJAR"
                    />
                    <TextField
                        label="Judul Utama"
                        value={title}
                        onChange={(t) => commit(badge, t, subtitle, items)}
                        placeholder="Enam program untuk semua jenjang"
                    />
                </div>
                <TextAreaField
                    label="Deskripsi / Subjudul"
                    value={subtitle}
                    onChange={(s) => commit(badge, title, s, items)}
                    placeholder="Setiap program punya target, durasi, dan fokus materi yang berbeda..."
                />
            </div>

            <div className="space-y-3">
                {items.map((program, index) => (
                    <ItemCard
                        key={program.id}
                        title={program.title || `Program ${index + 1}`}
                        badge={<PublishBadge published={program.published} />}
                        onRemove={() =>
                            commit(
                                badge,
                                title,
                                subtitle,
                                items.filter((p) => p.id !== program.id),
                            )
                        }
                    >
                        <div className="grid gap-3 md:grid-cols-2">
                            <TextField
                                label="Nama program"
                                value={program.title}
                                onChange={(title) => update(program.id, { title })}
                                className="md:col-span-2"
                            />
                            <TextField
                                label="Jenjang"
                                value={program.level}
                                onChange={(level) => update(program.id, { level })}
                            />
                            <TextField
                                label="Harga"
                                value={program.price}
                                onChange={(price) => update(program.id, { price })}
                            />
                            <TextField
                                label="Durasi"
                                value={program.duration}
                                onChange={(duration) => update(program.id, { duration })}
                            />
                            <TextField
                                label="Frekuensi"
                                value={program.frequency}
                                onChange={(frequency) => update(program.id, { frequency })}
                            />
                        </div>
                        <ImageField
                            value={program.image}
                            onChange={(image) => update(program.id, { image })}
                        />
                        <StringListEditor
                            label="Fokus materi"
                            values={program.topics}
                            onChange={(topics) => update(program.id, { topics })}
                            placeholder="Tambah materi..."
                        />
                        <ToggleField
                            label="Tampilkan di landing page"
                            checked={program.published}
                            onChange={(published) => update(program.id, { published })}
                        />
                    </ItemCard>
                ))}
            </div>
        </div>
    );
}

/* --------------------------------- Method --------------------------------- */

export function MethodEditor({ value, onChange }: { value: any; onChange: Updater<any> }) {
    const isObj = value && !Array.isArray(value) && typeof value === 'object';
    const badge = isObj ? (value.badge ?? 'CARA KAMI MENGAJAR') : 'CARA KAMI MENGAJAR';
    const title = isObj
        ? (value.title ?? 'Empat langkah yang terukur')
        : 'Empat langkah yang terukur';
    const subtitle = isObj
        ? (value.subtitle ??
          'Bukan sekadar masuk kelas lalu pulang. Ada proses yang jelas dari awal sampai laporan belajar.')
        : 'Bukan sekadar masuk kelas lalu pulang. Ada proses yang jelas dari awal sampai laporan belajar.';
    const items: MethodStep[] = Array.isArray(value) ? value : (value?.items ?? []);

    const commit = (b: string, t: string, s: string, it: MethodStep[]) => {
        onChange({ badge: b, title: t, subtitle: s, items: it });
    };

    const update = (id: string, patch: Partial<MethodStep>) =>
        commit(
            badge,
            title,
            subtitle,
            items.map((s) => (s.id === id ? { ...s, ...patch } : s)),
        );

    return (
        <div className="animate-fade-in space-y-5">
            <SectionHeader
                title="Metode Belajar"
                description="Langkah-langkah proses belajar yang ditampilkan ke pengunjung."
                action={
                    <AddButton
                        label="Tambah langkah"
                        onClick={() =>
                            commit(badge, title, subtitle, [
                                ...items,
                                {
                                    id: uid('m'),
                                    icon: 'mdi:check-circle-outline',
                                    title: '',
                                    duration: '',
                                    desc: '',
                                },
                            ])
                        }
                    />
                }
            />

            {/* Header Text Editor */}
            <div className="space-y-3 rounded-sm border border-border/70 bg-card p-4 shadow-sm">
                <p className="text-sm font-semibold">Teks Judul & Deskripsi Section</p>
                <div className="grid gap-3 sm:grid-cols-2">
                    <TextField
                        label="Teks Badge"
                        value={badge}
                        onChange={(b) => commit(b, title, subtitle, items)}
                        placeholder="CARA KAMI MENGAJAR"
                    />
                    <TextField
                        label="Judul Utama"
                        value={title}
                        onChange={(t) => commit(badge, t, subtitle, items)}
                        placeholder="Empat langkah yang terukur"
                    />
                </div>
                <TextAreaField
                    label="Deskripsi / Subjudul"
                    value={subtitle}
                    onChange={(s) => commit(badge, title, s, items)}
                    placeholder="Bukan sekadar masuk kelas lalu pulang..."
                />
            </div>

            <div className="space-y-3">
                {items.map((step, index) => (
                    <ItemCard
                        key={step.id}
                        title={`Langkah ${index + 1}: ${step.title || 'Baru'}`}
                        onRemove={() =>
                            commit(
                                badge,
                                title,
                                subtitle,
                                items.filter((s) => s.id !== step.id),
                            )
                        }
                    >
                        <div className="flex items-center gap-3">
                            <span className="bg-brand-gradient-soft text-primary flex size-10 shrink-0 items-center justify-center rounded-sm">
                                <Icon icon={step.icon || 'mdi:check'} className="text-xl" />
                            </span>
                            <TextField
                                label="Ikon"
                                value={step.icon}
                                onChange={(icon) => update(step.id, { icon })}
                                className="flex-1"
                            />
                        </div>
                        <div className="grid gap-3 sm:grid-cols-2">
                            <TextField
                                label="Judul"
                                value={step.title}
                                onChange={(title) => update(step.id, { title })}
                            />
                            <TextField
                                label="Durasi"
                                value={step.duration}
                                onChange={(duration) => update(step.id, { duration })}
                            />
                        </div>
                        <TextAreaField
                            label="Deskripsi"
                            value={step.desc}
                            onChange={(desc) => update(step.id, { desc })}
                        />
                    </ItemCard>
                ))}
            </div>
        </div>
    );
}

/* -------------------------------- Schedule -------------------------------- */

export function ScheduleEditor({ value, onChange }: { value: any; onChange: Updater<any> }) {
    const isObj = value && !Array.isArray(value) && typeof value === 'object';
    const badge = isObj ? (value.badge ?? 'JADWAL') : 'JADWAL';
    const title = isObj
        ? (value.title ?? 'Pilih waktu yang paling pas')
        : 'Pilih waktu yang paling pas';
    const subtitle = isObj
        ? (value.subtitle ??
          'Tersedia sesi sore dan akhir pekan. Kelas baru dibuka setiap awal bulan.')
        : 'Tersedia sesi sore dan akhir pekan. Kelas baru dibuka setiap awal bulan.';
    const items: ScheduleRow[] = Array.isArray(value) ? value : (value?.items ?? []);

    const commit = (b: string, t: string, s: string, it: ScheduleRow[]) => {
        onChange({ badge: b, title: t, subtitle: s, items: it });
    };

    const update = (id: string, patch: Partial<ScheduleRow>) =>
        commit(
            badge,
            title,
            subtitle,
            items.map((r) => (r.id === id ? { ...r, ...patch } : r)),
        );

    return (
        <div className="animate-fade-in space-y-5">
            <SectionHeader
                title="Jadwal Kelas"
                description="Tabel jadwal yang tampil di halaman publik."
                action={
                    <AddButton
                        label="Tambah baris"
                        onClick={() =>
                            commit(badge, title, subtitle, [
                                ...items,
                                {
                                    id: uid('sch'),
                                    program: '',
                                    days: '',
                                    time: '',
                                    type: 'Reguler',
                                    quota: '',
                                },
                            ])
                        }
                    />
                }
            />

            {/* Header Text Editor */}
            <div className="space-y-3 rounded-sm border border-border/70 bg-card p-4 shadow-sm">
                <p className="text-sm font-semibold">Teks Judul & Deskripsi Section</p>
                <div className="grid gap-3 sm:grid-cols-2">
                    <TextField
                        label="Teks Badge"
                        value={badge}
                        onChange={(b) => commit(b, title, subtitle, items)}
                        placeholder="JADWAL"
                    />
                    <TextField
                        label="Judul Utama"
                        value={title}
                        onChange={(t) => commit(badge, t, subtitle, items)}
                        placeholder="Pilih waktu yang paling pas"
                    />
                </div>
                <TextAreaField
                    label="Deskripsi / Subjudul"
                    value={subtitle}
                    onChange={(s) => commit(badge, title, s, items)}
                    placeholder="Tersedia sesi sore dan akhir pekan..."
                />
            </div>

            <div className="space-y-3">
                {items.map((row, index) => (
                    <ItemCard
                        key={row.id}
                        title={row.program || `Baris ${index + 1}`}
                        onRemove={() =>
                            commit(
                                badge,
                                title,
                                subtitle,
                                items.filter((r) => r.id !== row.id),
                            )
                        }
                    >
                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            <TextField
                                label="Program"
                                value={row.program}
                                onChange={(program) => update(row.id, { program })}
                            />
                            <TextField
                                label="Hari"
                                value={row.days}
                                onChange={(days) => update(row.id, { days })}
                            />
                            <TextField
                                label="Jam"
                                value={row.time}
                                onChange={(time) => update(row.id, { time })}
                            />
                            <TextField
                                label="Jenis"
                                value={row.type}
                                onChange={(type) => update(row.id, { type })}
                            />
                            <TextField
                                label="Kuota"
                                value={row.quota}
                                onChange={(quota) => update(row.id, { quota })}
                            />
                        </div>
                    </ItemCard>
                ))}
            </div>
        </div>
    );
}

/* ------------------------------- Facilities ------------------------------- */

export function FacilitiesEditor({ value, onChange }: { value: any; onChange: Updater<any> }) {
    const isObj = value && !Array.isArray(value) && typeof value === 'object';
    const badge = isObj ? (value.badge ?? 'FASILITAS') : 'FASILITAS';
    const title = isObj
        ? (value.title ?? 'Belajar nyaman, orang tua tenang')
        : 'Belajar nyaman, orang tua tenang';
    const subtitle = isObj
        ? (value.subtitle ??
          'Kami memperhatikan hal-hal kecil yang membuat siswa betah dan fokus selama sesi belajar.')
        : 'Kami memperhatikan hal-hal kecil yang membuat siswa betah dan fokus selama sesi belajar.';
    const items: Facility[] = Array.isArray(value) ? value : (value?.items ?? []);

    const commit = (b: string, t: string, s: string, it: Facility[]) => {
        onChange({ badge: b, title: t, subtitle: s, items: it });
    };

    const update = (id: string, patch: Partial<Facility>) =>
        commit(
            badge,
            title,
            subtitle,
            items.map((f) => (f.id === id ? { ...f, ...patch } : f)),
        );

    return (
        <div className="animate-fade-in space-y-5">
            <SectionHeader
                title="Fasilitas"
                description="Sarana yang tersedia di cabang, ditampilkan sebagai daftar."
                action={
                    <AddButton
                        label="Tambah fasilitas"
                        onClick={() =>
                            commit(badge, title, subtitle, [
                                ...items,
                                { id: uid('fac'), icon: 'mdi:star-outline', title: '', desc: '' },
                            ])
                        }
                    />
                }
            />

            {/* Header Text Editor */}
            <div className="space-y-3 rounded-sm border border-border/70 bg-card p-4 shadow-sm">
                <p className="text-sm font-semibold">Teks Judul & Deskripsi Section</p>
                <div className="grid gap-3 sm:grid-cols-2">
                    <TextField
                        label="Teks Badge"
                        value={badge}
                        onChange={(b) => commit(b, title, subtitle, items)}
                        placeholder="FASILITAS"
                    />
                    <TextField
                        label="Judul Utama"
                        value={title}
                        onChange={(t) => commit(badge, t, subtitle, items)}
                        placeholder="Belajar nyaman, orang tua tenang"
                    />
                </div>
                <TextAreaField
                    label="Deskripsi / Subjudul"
                    value={subtitle}
                    onChange={(s) => commit(badge, title, s, items)}
                    placeholder="Kami memperhatikan hal-hal kecil yang membuat siswa betah..."
                />
            </div>

            <div className="grid gap-3 md:grid-cols-2">
                {items.map((item, index) => (
                    <ItemCard
                        key={item.id}
                        title={item.title || `Fasilitas ${index + 1}`}
                        onRemove={() =>
                            commit(
                                badge,
                                title,
                                subtitle,
                                items.filter((f) => f.id !== item.id),
                            )
                        }
                    >
                        <div className="flex items-center gap-3">
                            <span className="bg-brand-gradient-soft text-primary flex size-10 shrink-0 items-center justify-center rounded-sm">
                                <Icon icon={item.icon || 'mdi:star'} className="text-xl" />
                            </span>
                            <TextField
                                label="Ikon"
                                value={item.icon}
                                onChange={(icon) => update(item.id, { icon })}
                                className="flex-1"
                            />
                        </div>
                        <TextField
                            label="Judul"
                            value={item.title}
                            onChange={(title) => update(item.id, { title })}
                        />
                        <TextAreaField
                            label="Deskripsi"
                            value={item.desc}
                            onChange={(desc) => update(item.id, { desc })}
                        />
                    </ItemCard>
                ))}
            </div>
        </div>
    );
}

/* --------------------------------- Why Us --------------------------------- */

export function WhyUsEditor({
    value,
    onChange,
}: {
    value: WhyUsContent;
    onChange: Updater<WhyUsContent>;
}) {
    const safeValue: WhyUsContent = value || {
        heading: 'Kenapa memilih Bimbel Cerdas?',
        description:
            'Kami menghadirkan pengalaman belajar yang personal, terukur, dan menyenangkan untuk hasil yang nyata.',
        buttonText: 'Selengkapnya',
        buttonHref: '#tentang',
        items: [
            {
                id: 'wu-1',
                icon: 'mdi:clipboard-text-outline',
                title: 'Materi Terstruktur',
                desc: 'Rangkaian materi disusun runtut mulai dari dasar hingga mahir.',
            },
            {
                id: 'wu-2',
                icon: 'mdi:gem',
                title: 'Pengajar Berkualitas',
                desc: 'Tutor diseleksi ketat dan berpengalaman mengajar di bidangnya.',
            },
            {
                id: 'wu-3',
                icon: 'mdi:inbox-multiple-outline',
                title: 'Evaluasi Rutin',
                desc: 'Kuis dan try out berkala untuk mengukur kesiapan siswa.',
            },
        ],
    };

    const updateItem = (id: string, patch: Partial<(typeof safeValue.items)[0]>) =>
        onChange({
            ...safeValue,
            items: safeValue.items.map((it) => (it.id === id ? { ...it, ...patch } : it)),
        });

    return (
        <div className="animate-fade-in space-y-5">
            <SectionHeader
                title="Keunggulan (Kenapa Memilih Kami)"
                description="Bagian kartu keunggulan dan alasan memilih bimbel dengan tombol aksi."
                action={
                    <AddButton
                        label="Tambah poin"
                        onClick={() =>
                            onChange({
                                ...safeValue,
                                items: [
                                    ...safeValue.items,
                                    {
                                        id: uid('wu'),
                                        icon: 'mdi:check',
                                        title: 'Keunggulan baru',
                                        desc: '',
                                    },
                                ],
                            })
                        }
                    />
                }
            />

            <div className="space-y-3 rounded-sm border border-border/70 bg-card p-4 shadow-sm">
                <p className="text-sm font-semibold">Teks Kartu Utama</p>
                <TextField
                    label="Judul Kartu Utama"
                    value={safeValue.heading}
                    onChange={(heading) => onChange({ ...safeValue, heading })}
                    placeholder="Kenapa memilih Bimbel Cerdas?"
                />
                <TextAreaField
                    label="Deskripsi"
                    value={safeValue.description}
                    onChange={(description) => onChange({ ...safeValue, description })}
                    placeholder="Kami menghadirkan pengalaman belajar..."
                />
                <div className="grid gap-3 sm:grid-cols-2">
                    <TextField
                        label="Teks Tombol"
                        value={safeValue.buttonText}
                        onChange={(buttonText) => onChange({ ...safeValue, buttonText })}
                        placeholder="Selengkapnya"
                    />
                    <TextField
                        label="Tautan Tombol"
                        value={safeValue.buttonHref}
                        onChange={(buttonHref) => onChange({ ...safeValue, buttonHref })}
                        placeholder="#tentang"
                    />
                </div>
            </div>

            <div className="space-y-3">
                <p className="text-sm font-semibold">Kartu Keunggulan (Poin Pilihan)</p>
                <div className="grid gap-3 md:grid-cols-2">
                    {safeValue.items.map((item, index) => (
                        <ItemCard
                            key={item.id}
                            title={item.title || `Poin ${index + 1}`}
                            onRemove={() =>
                                onChange({
                                    ...safeValue,
                                    items: safeValue.items.filter((it) => it.id !== item.id),
                                })
                            }
                        >
                            <div className="flex items-center gap-3">
                                <span className="bg-brand-gradient-soft text-primary flex size-10 shrink-0 items-center justify-center rounded-sm">
                                    <Icon icon={item.icon || 'mdi:star'} className="text-xl" />
                                </span>
                                <TextField
                                    label="Ikon"
                                    value={item.icon}
                                    onChange={(icon) => updateItem(item.id, { icon })}
                                    className="flex-1"
                                />
                            </div>
                            <TextField
                                label="Judul"
                                value={item.title}
                                onChange={(title) => updateItem(item.id, { title })}
                            />
                            <TextAreaField
                                label="Deskripsi"
                                value={item.desc}
                                onChange={(desc) => updateItem(item.id, { desc })}
                            />
                        </ItemCard>
                    ))}
                </div>
            </div>
        </div>
    );
}

/* --------------------------------- Results -------------------------------- */

export function ResultsEditor({
    value,
    onChange,
}: {
    value: ResultsContent;
    onChange: Updater<ResultsContent>;
}) {
    const safeValue: ResultsContent = value || {
        badge: 'HASIL BELAJAR',
        title: 'Progres yang bisa diukur, bukan sekadar janji',
        note: 'Setiap siswa punya catatan nilai awal dan evaluasi berkala. Angka di bawah ini berasal dari rekap internal evaluasi semester ganjil 2025/2026.',
        stats: [
            { id: 'rs-1', value: '87%', label: 'siswa naik ≥ 1,5 poin', note: 'dalam 3 bulan' },
            {
                id: 'rs-2',
                value: '120+',
                label: 'alumni lolos sekolah / PTN favorit',
                note: 'tahun 2025',
            },
            {
                id: 'rs-3',
                value: '96%',
                label: 'rata-rata kehadiran siswa',
                note: 'semester ganjil',
            },
            { id: 'rs-4', value: '4,9', label: 'dari 5 kepuasan orang tua', note: '1.240 ulasan' },
        ],
        chartTitle: 'Rata-rata kenaikan nilai',
        chartSubtitle: 'Selisih nilai evaluasi awal dan evaluasi ke-3.',
        subjects: [
            { id: 'sb-1', name: 'Matematika', value: 18 },
            { id: 'sb-2', name: 'IPA / Sains', value: 15 },
            { id: 'sb-3', name: 'Bahasa Inggris', value: 14 },
            { id: 'sb-4', name: 'Bahasa Indonesia', value: 11 },
        ],
        tipText:
            'Siswa yang mengikuti minimal 80% sesi menunjukkan kenaikan paling konsisten. Karena itu kehadiran menjadi salah satu hal yang kami pantau.',
    };

    const updateStat = (id: string, patch: Partial<(typeof safeValue.stats)[0]>) =>
        onChange({
            ...safeValue,
            stats: safeValue.stats.map((s) => (s.id === id ? { ...s, ...patch } : s)),
        });

    const updateSubject = (id: string, patch: Partial<(typeof safeValue.subjects)[0]>) =>
        onChange({
            ...safeValue,
            subjects: safeValue.subjects.map((sb) => (sb.id === id ? { ...sb, ...patch } : sb)),
        });

    return (
        <div className="animate-fade-in space-y-5">
            <SectionHeader
                title="Hasil Belajar & Statistik"
                description="Statistik progres belajar, kartu angka capaian, dan grafik kenaikan nilai siswa."
            />

            <div className="space-y-3 rounded-sm border border-border/70 bg-card p-4 shadow-sm">
                <p className="text-sm font-semibold">Teks Judul & Keterangan</p>
                <div className="grid gap-3 sm:grid-cols-2">
                    <TextField
                        label="Teks Badge"
                        value={safeValue.badge}
                        onChange={(badge) => onChange({ ...safeValue, badge })}
                        placeholder="HASIL BELAJAR"
                    />
                    <TextField
                        label="Judul Utama"
                        value={safeValue.title}
                        onChange={(title) => onChange({ ...safeValue, title })}
                        placeholder="Progres yang bisa diukur, bukan sekadar janji"
                    />
                </div>
                <TextAreaField
                    label="Catatan / Keterangan"
                    value={safeValue.note}
                    onChange={(note) => onChange({ ...safeValue, note })}
                    placeholder="Setiap siswa punya catatan nilai awal..."
                />
            </div>

            {/* 4 Stats Cards */}
            <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">4 Kartu Capaian Utama</p>
                    <AddButton
                        label="Tambah kartu"
                        onClick={() =>
                            onChange({
                                ...safeValue,
                                stats: [
                                    ...safeValue.stats,
                                    { id: uid('rs'), value: '100%', label: 'Capaian', note: '' },
                                ],
                            })
                        }
                    />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                    {safeValue.stats.map((stat, idx) => (
                        <ItemCard
                            key={stat.id}
                            title={`Statistik ${idx + 1}: ${stat.value}`}
                            onRemove={() =>
                                onChange({
                                    ...safeValue,
                                    stats: safeValue.stats.filter((s) => s.id !== stat.id),
                                })
                            }
                        >
                            <div className="grid gap-3 sm:grid-cols-3">
                                <TextField
                                    label="Angka / Persen"
                                    value={stat.value}
                                    onChange={(value) => updateStat(stat.id, { value })}
                                    placeholder="87%"
                                />
                                <TextField
                                    label="Label"
                                    value={stat.label}
                                    onChange={(label) => updateStat(stat.id, { label })}
                                    placeholder="siswa naik ≥ 1,5 poin"
                                    className="sm:col-span-2"
                                />
                            </div>
                            <TextField
                                label="Catatan Kecil"
                                value={stat.note}
                                onChange={(note) => updateStat(stat.id, { note })}
                                placeholder="dalam 3 bulan"
                            />
                        </ItemCard>
                    ))}
                </div>
            </div>

            {/* Chart / Subject Progress */}
            <div className="space-y-3 rounded-sm border border-border/70 bg-card p-4 shadow-sm">
                <p className="text-sm font-semibold">Grafik Rata-rata Kenaikan Nilai</p>
                <div className="grid gap-3 sm:grid-cols-2">
                    <TextField
                        label="Judul Grafik"
                        value={safeValue.chartTitle}
                        onChange={(chartTitle) => onChange({ ...safeValue, chartTitle })}
                        placeholder="Rata-rata kenaikan nilai"
                    />
                    <TextField
                        label="Subjudul Grafik"
                        value={safeValue.chartSubtitle}
                        onChange={(chartSubtitle) => onChange({ ...safeValue, chartSubtitle })}
                        placeholder="Selisih nilai evaluasi awal dan evaluasi ke-3."
                    />
                </div>

                <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold">
                            Daftar Mata Pelajaran & Nilai Kenaikan (%)
                        </p>
                        <AddButton
                            label="Tambah mapel"
                            onClick={() =>
                                onChange({
                                    ...safeValue,
                                    subjects: [
                                        ...safeValue.subjects,
                                        { id: uid('sb'), name: 'Mapel Baru', value: 10 },
                                    ],
                                })
                            }
                        />
                    </div>
                    {safeValue.subjects.map((sb) => (
                        <div
                            key={sb.id}
                            className="flex items-center gap-3 p-3 rounded-sm border bg-muted/20"
                        >
                            <TextField
                                label="Nama Mapel"
                                value={sb.name}
                                onChange={(name) => updateSubject(sb.id, { name })}
                                className="flex-1"
                            />
                            <TextField
                                label="Kenaikan (+%)"
                                type="number"
                                value={String(sb.value)}
                                onChange={(val) => updateSubject(sb.id, { value: Number(val) })}
                                className="w-28"
                            />
                            <Button
                                variant="ghost"
                                size="icon-sm"
                                className="text-muted-foreground hover:text-destructive mt-5"
                                onClick={() =>
                                    onChange({
                                        ...safeValue,
                                        subjects: safeValue.subjects.filter((s) => s.id !== sb.id),
                                    })
                                }
                            >
                                <Icon icon="mdi:trash-can-outline" />
                            </Button>
                        </div>
                    ))}
                </div>

                <TextAreaField
                    label="Catatan Tips Bawah"
                    value={safeValue.tipText}
                    onChange={(tipText) => onChange({ ...safeValue, tipText })}
                    placeholder="Siswa yang mengikuti minimal 80% sesi menunjukkan..."
                />
            </div>
        </div>
    );
}

/* -------------------------------- Trainers -------------------------------- */

export function TrainersEditor({
    value,
    onChange,
}: {
    value: TrainersContent;
    onChange: Updater<TrainersContent>;
}) {
    const safeValue: TrainersContent = value || {
        badge: 'TIM PENGAJAR',
        title: 'Belajar bersama pengajar terbaik',
        subtitle:
            'Pengajar ahli dan berdedikasi membimbing setiap siswa dengan sabar dan metode interaktif.',
    };

    return (
        <div className="animate-fade-in space-y-5">
            <SectionHeader
                title="Tim Pengajar"
                description="Teks pengantar untuk bagian tim pengajar di landing page. Data kartu pengajar diambil otomatis dari sistem guru aktif."
            />

            <div className="space-y-3 rounded-sm border border-border/70 bg-card p-4 shadow-sm">
                <p className="text-sm font-semibold">Teks Judul & Deskripsi Section</p>
                <div className="grid gap-3 sm:grid-cols-2">
                    <TextField
                        label="Teks Badge"
                        value={safeValue.badge}
                        onChange={(badge) => onChange({ ...safeValue, badge })}
                        placeholder="TIM PENGAJAR"
                    />
                    <TextField
                        label="Judul Utama"
                        value={safeValue.title}
                        onChange={(title) => onChange({ ...safeValue, title })}
                        placeholder="Belajar bersama pengajar terbaik"
                    />
                </div>
                <TextAreaField
                    label="Deskripsi / Subjudul (Opsional)"
                    value={safeValue.subtitle || ''}
                    onChange={(subtitle) => onChange({ ...safeValue, subtitle })}
                    placeholder="Pengajar ahli dan berdedikasi..."
                />
            </div>

            <div className="rounded-sm border border-border/70 bg-muted/20 p-4 text-xs text-muted-foreground space-y-1">
                <p className="font-semibold text-foreground">💡 Informasi Integrasi Guru:</p>
                <p>
                    Daftar foto dan profil pengajar akan diambil secara otomatis dari menu{' '}
                    <strong>Guru</strong> yang berstatus "Masih Aktif Bekerja". Anda dapat mengelola
                    foto, spesialisasi program, dan biodata pengajar langsung melalui menu{' '}
                    <strong>Guru</strong> di dashboard admin.
                </p>
            </div>
        </div>
    );
}
