'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Icon } from '@iconify/react';

import { http } from '@/lib/http';
import { parseAxiosError } from '@/lib/parse-axios-error';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/toast';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

import TeacherForm from '@/modules/teacher/teacher-form';
import TeacherAvailabilityForm from '@/modules/teacher/teacher-availability-form';
import TeacherProgramForm from '@/modules/teacher/teacher-program-form';
import TeacherBranchForm from '@/modules/teacher/teacher-branch-form';
import TeacherPhoto from '@/components/teacher-photo';

export default function TeacherDetailPage() {
    const params = useParams();
    const slug = (params?.slug as string) || '';
    const [teacher, setTeacher] = useState<any | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('profile');

    const loadTeacher = async () => {
        try {
            const response = await http.get(`/teachers?slug=${slug}`);
            const data = response.data.data?.[0];
            setTeacher(data ?? null);
        } catch (error) {
            const { message } = parseAxiosError(error);
            toast.add({ title: 'Gagal memuat data guru', type: 'error', description: message });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (slug) {
            loadTeacher();
        }
    }, [slug]);

    if (loading) {
        return (
            <div className="flex h-64 items-center justify-center text-muted-foreground">
                <Icon icon="mdi:loading" className="animate-spin text-2xl mr-2" />
                Memuat data guru...
            </div>
        );
    }

    if (!teacher) {
        return (
            <div className="space-y-4 py-8 text-center">
                <p className="text-muted-foreground">Data guru tidak ditemukan.</p>
                <Button
                    variant="outline"
                    nativeButton={false}
                    render={<Link href="/teacher-management" />}
                >
                    <Icon icon="mdi:arrow-left" />
                    Kembali ke Manajemen Guru
                </Button>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Top Navigation & Info */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <Button
                        variant="outline"
                        size="icon"
                        nativeButton={false}
                        render={<Link href="/teacher-management" />}
                    >
                        <Icon icon="mdi:arrow-left" className="text-lg" />
                    </Button>
                    <div className="flex items-center gap-3">
                        <TeacherPhoto slug={teacher.photo} className="size-12 rounded-full" />
                        <div>
                            <div className="flex items-center gap-2">
                                <h1 className="font-heading text-xl font-bold tracking-tight">
                                    {teacher.full_name}
                                </h1>
                                <Badge
                                    variant={
                                        teacher.still_actively_working ? 'default' : 'secondary'
                                    }
                                >
                                    {teacher.still_actively_working ? 'Aktif' : 'Nonaktif'}
                                </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                {teacher.position || 'Guru'} · {teacher.email || 'Belum ada email'}{' '}
                                · {teacher.phone_number || '-'}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Unified Multi-section Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
                <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto p-1 bg-muted/60">
                    <TabsTrigger value="profile" className="flex items-center gap-2 py-2">
                        <Icon icon="mingcute:user-edit-line" className="text-base" />
                        <span>Profil & Data Guru</span>
                    </TabsTrigger>
                    <TabsTrigger value="availability" className="flex items-center gap-2 py-2">
                        <Icon icon="akar-icons:calendar" className="text-base" />
                        <span>Ketersediaan Mengajar</span>
                    </TabsTrigger>
                    <TabsTrigger value="programs" className="flex items-center gap-2 py-2">
                        <Icon
                            icon="healthicons:i-training-class-outline-24px"
                            className="text-base"
                        />
                        <span>Program yang Diampu</span>
                    </TabsTrigger>
                    <TabsTrigger value="branches" className="flex items-center gap-2 py-2">
                        <Icon icon="mdi:map-marker-outline" className="text-base" />
                        <span>Penempatan Cabang</span>
                    </TabsTrigger>
                </TabsList>

                {/* Tab 1: Profile */}
                <TabsContent value="profile">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Form Edit Profil Guru</CardTitle>
                            <CardDescription>
                                Perbarui biodata lengkap guru, foto profil, dan jabatan.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <TeacherForm
                                type="update"
                                slug={slug}
                                onSuccess={() => {
                                    toast.add({
                                        title: 'Sukses',
                                        type: 'success',
                                        description: 'Profil guru berhasil diperbarui.',
                                    });
                                    loadTeacher();
                                }}
                            />
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Tab 2: Availability */}
                <TabsContent value="availability">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Jadwal Ketersediaan Guru</CardTitle>
                            <CardDescription>
                                Atur hari dan jam ketersediaan mengajar guru ini.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <TeacherAvailabilityForm
                                teacherId={teacher.id}
                                onSuccess={() => {
                                    toast.add({
                                        title: 'Sukses',
                                        type: 'success',
                                        description: 'Ketersediaan guru berhasil disimpan.',
                                    });
                                }}
                            />
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Tab 3: Programs */}
                <TabsContent value="programs">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Program Belajar yang Diampu</CardTitle>
                            <CardDescription>
                                Hubungkan program-program belajar yang diajarkan oleh guru ini.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <TeacherProgramForm teacherId={teacher.id} />
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Tab 4: Branches */}
                <TabsContent value="branches">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Penempatan Cabang</CardTitle>
                            <CardDescription>
                                Tentukan cabang tempat guru ini bertugas aktif.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <TeacherBranchForm
                                teacherId={teacher.id}
                                onSuccess={() => {
                                    toast.add({
                                        title: 'Sukses',
                                        type: 'success',
                                        description: 'Penempatan cabang berhasil disimpan.',
                                    });
                                }}
                            />
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
