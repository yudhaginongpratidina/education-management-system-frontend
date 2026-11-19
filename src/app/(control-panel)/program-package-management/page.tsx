'use client';

// dependencies
import { Icon } from '@iconify/react';
import { useState, useEffect } from 'react';

// utils
import { http } from '@/lib/http';
import { parseAxiosError } from '@/lib/parse-axios-error';
import { formatCurrency } from '@/lib/currency';

// components
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from '@/components/ui/toast';
import { Button } from '@/components/ui/button';

// modules components
import ProgramPackageForm from '@/modules/program/program-package-form';

export default function Page() {
    const [programs, setPrograms] = useState<any[]>([]);
    const [selectedProgram, setSelectedProgram] = useState<string>('');
    const [packages, setPackages] = useState<any[]>([]);
    const [loadingPackages, setLoadingPackages] = useState(false);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [editingPackage, setEditingPackage] = useState<any>(null);

    useEffect(() => {
        fetchPrograms();
    }, []);

    useEffect(() => {
        if (selectedProgram) {
            fetchPackages();
        } else {
            setPackages([]);
        }
    }, [selectedProgram]);

    const fetchPrograms = async () => {
        try {
            const res = await http.get('/programs');
            const list = res.data.data || [];
            setPrograms(list);
            if (list.length > 0 && !selectedProgram) {
                setSelectedProgram(list[0].slug);
            }
        } catch (e) {
            toast.add({ title: 'Error', type: 'error', description: parseAxiosError(e).message });
        }
    };

    const fetchPackages = async () => {
        setLoadingPackages(true);
        try {
            const res = await http.get(`/program-packages/${selectedProgram}`);
            setPackages(res.data.data || []);
        } catch (e) {
            toast.add({ title: 'Error', type: 'error', description: parseAxiosError(e).message });
        } finally {
            setLoadingPackages(false);
        }
    };

    const onDelete = async (slug: string) => {
        try {
            await http.delete(`/program-packages/${selectedProgram}/${slug}`);
            toast.add({ title: 'Success', type: 'success', description: 'Paket berhasil dihapus' });
            fetchPackages();
        } catch (e) {
            toast.add({ title: 'Error', type: 'error', description: parseAxiosError(e).message });
        }
    };

    const activeProgramObj = programs.find((p) => p.slug === selectedProgram);

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="font-heading text-2xl font-bold tracking-tight">
                        Paket Belajar
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Kelola paket belajar, durasi, intensitas, dan harga untuk setiap program.
                    </p>
                </div>
                {selectedProgram && (
                    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                        <DialogTrigger
                            render={
                                <Button
                                    className="h-10 gap-2"
                                    onClick={() => {
                                        setEditingPackage(null);
                                    }}
                                >
                                    <Icon icon="mdi:plus" className="text-lg" />
                                    Tambah Paket{' '}
                                    {activeProgramObj?.name ? `(${activeProgramObj.name})` : ''}
                                </Button>
                            }
                        />
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>
                                    {editingPackage ? 'Edit' : 'Tambah'} Paket Belajar
                                </DialogTitle>
                            </DialogHeader>
                            <ProgramPackageForm
                                type={editingPackage ? 'update' : 'create'}
                                slug={editingPackage ? editingPackage.slug : selectedProgram}
                                programSlug={selectedProgram}
                                initialData={editingPackage}
                                onSuccess={() => {
                                    setIsDialogOpen(false);
                                    fetchPackages();
                                }}
                            />
                        </DialogContent>
                    </Dialog>
                )}
            </div>

            {/* Tab Navigation for Programs */}
            {programs.length > 0 && (
                <Tabs value={selectedProgram} onValueChange={setSelectedProgram}>
                    <TabsList className="flex flex-wrap h-auto gap-2 bg-muted/60 p-1.5 justify-start rounded-md">
                        {programs.map((p) => (
                            <TabsTrigger
                                key={p.slug}
                                value={p.slug}
                                className="px-4 py-2 font-medium capitalize rounded-sm transition-all"
                            >
                                <Icon
                                    icon="mdi:book-education-outline"
                                    className="mr-1.5 text-base"
                                />
                                {p.name}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                </Tabs>
            )}

            {/* Package Table */}
            {selectedProgram && (
                <div className="rounded-sm border border-border/70 bg-card shadow-card">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Nama Paket</TableHead>
                                <TableHead>Durasi</TableHead>
                                <TableHead>Intensitas</TableHead>
                                <TableHead>Harga</TableHead>
                                <TableHead className="w-24">Aksi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {loadingPackages ? (
                                <TableRow>
                                    <TableCell
                                        colSpan={5}
                                        className="py-8 text-center text-muted-foreground"
                                    >
                                        <Icon
                                            icon="mdi:loading"
                                            className="animate-spin inline-block text-xl mr-2"
                                        />
                                        Memuat paket belajar...
                                    </TableCell>
                                </TableRow>
                            ) : packages.length === 0 ? (
                                <TableRow>
                                    <TableCell
                                        colSpan={5}
                                        className="py-8 text-center text-muted-foreground"
                                    >
                                        Belum ada paket belajar untuk program ini.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                packages.map((p) => (
                                    <TableRow key={p.slug}>
                                        <TableCell className="font-medium">{p.name}</TableCell>
                                        <TableCell>
                                            {p.duration_months}{' '}
                                            {p.session_period === 'MONTH' ? 'Bulan' : 'Minggu'}
                                        </TableCell>
                                        <TableCell>{p.sessions_per_period} sesi</TableCell>
                                        <TableCell>
                                            <div className="flex flex-col gap-0.5">
                                                {Number(p.selling_price) !== 0 &&
                                                Number(p.selling_price) !==
                                                    Number(p.normal_price) ? (
                                                    <>
                                                        <del className="text-muted-foreground text-xs">
                                                            Rp {formatCurrency(p.normal_price)}
                                                        </del>
                                                        <span className="font-bold text-primary">
                                                            Rp {formatCurrency(p.selling_price)}
                                                        </span>
                                                    </>
                                                ) : (
                                                    <span className="font-bold">
                                                        Rp {formatCurrency(p.normal_price)}
                                                    </span>
                                                )}
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-1.5">
                                                <Button
                                                    size="icon"
                                                    variant="outline"
                                                    onClick={() => {
                                                        setEditingPackage(p);
                                                        setIsDialogOpen(true);
                                                    }}
                                                >
                                                    <Icon icon="mingcute:edit-line" />
                                                </Button>
                                                <AlertDialog>
                                                    <AlertDialogTrigger
                                                        render={
                                                            <Button
                                                                size="icon"
                                                                variant="outline"
                                                                className="text-destructive hover:bg-destructive/10"
                                                            >
                                                                <Icon icon="mdi:trash" />
                                                            </Button>
                                                        }
                                                    />
                                                    <AlertDialogContent>
                                                        <AlertDialogHeader>
                                                            <AlertDialogTitle>
                                                                KONFIRMASI HAPUS
                                                            </AlertDialogTitle>
                                                            <AlertDialogDescription>
                                                                Yakin ingin menghapus paket &quot;
                                                                {p.name}&quot;?
                                                            </AlertDialogDescription>
                                                        </AlertDialogHeader>
                                                        <AlertDialogFooter>
                                                            <AlertDialogCancel>
                                                                Batal
                                                            </AlertDialogCancel>
                                                            <AlertDialogAction
                                                                onClick={() => onDelete(p.slug)}
                                                            >
                                                                Ya, Hapus
                                                            </AlertDialogAction>
                                                        </AlertDialogFooter>
                                                    </AlertDialogContent>
                                                </AlertDialog>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>
            )}
        </div>
    );
}
