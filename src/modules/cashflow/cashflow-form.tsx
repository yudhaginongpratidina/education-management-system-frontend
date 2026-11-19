'use client';

// dependencies
import { useEffect, useState } from 'react';
import { Icon } from '@iconify/react';

// utils
import { http } from '@/lib/http';
import { parseAxiosError } from '@/lib/parse-axios-error';
import { extractList, toDateInput } from '@/lib/ems-constants';

// components
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { toast } from '@/components/ui/toast';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';

const TYPE_OPTIONS = [
    { value: 'INCOME', label: 'Masuk' },
    { value: 'EXPENSE', label: 'Keluar' },
];

const INCOME_CATEGORIES = ['Pendaftaran', 'SPP bulanan', 'Seragam', 'Buku', 'Lain-lain'];

const PAYMENT_OPTIONS = [
    { value: 'CASH', label: 'Tunai' },
    { value: 'TRANSFER', label: 'Transfer' },
    { value: 'QRIS', label: 'QRIS' },
    { value: 'OTHER', label: 'Lainnya' },
];

export default function CashflowForm({
    type,
    item,
    onSuccess,
}: {
    type: 'create' | 'update';
    item?: any;
    onSuccess: () => void;
}) {
    const [branches, setBranches] = useState<any[]>([]);
    const [students, setStudents] = useState<any[]>([]);
    const [submitting, setSubmitting] = useState(false);

    const [transactionDate, setTransactionDate] = useState<string>(
        toDateInput(item?.transaction_date) || new Date().toISOString().slice(0, 10),
    );
    const [flowType, setFlowType] = useState<string>(item?.type ?? 'INCOME');
    const [branchId, setBranchId] = useState<string>(item?.branch_id ? String(item.branch_id) : '');
    const [studentId, setStudentId] = useState<string>(
        item?.student_id ? String(item.student_id) : 'none',
    );
    const [category, setCategory] = useState<string>(item?.category ?? '');
    const [description, setDescription] = useState<string>(item?.description ?? '');
    const [amount, setAmount] = useState<string>(item?.amount != null ? String(item.amount) : '');
    const [paymentMethod, setPaymentMethod] = useState<string>(item?.payment_method ?? '');
    const [reference, setReference] = useState<string>(item?.reference ?? '');
    const [notes, setNotes] = useState<string>(item?.notes ?? '');

    useEffect(() => {
        http.get('/branches')
            .then((response) => setBranches(extractList(response.data)))
            .catch(() => setBranches([]));

        http.get('/students')
            .then((response) => setStudents(extractList(response.data)))
            .catch(() => setStudents([]));
    }, []);

    const onSubmit = async () => {
        if (!description.trim()) {
            toast.add({ title: 'Error', type: 'error', description: 'Keterangan wajib diisi' });
            return;
        }
        if (!amount || Number(amount) <= 0) {
            toast.add({
                title: 'Error',
                type: 'error',
                description: 'Nominal harus lebih dari 0',
            });
            return;
        }

        const payload = {
            transaction_date: transactionDate,
            type: flowType,
            branch_id: branchId ? Number(branchId) : null,
            student_id: studentId && studentId !== 'none' ? Number(studentId) : null,
            category: category.trim() || null,
            description: description.trim(),
            amount: Number(amount),
            payment_method: paymentMethod || null,
            reference: reference.trim() || null,
            notes: notes.trim() || null,
        };

        setSubmitting(true);
        try {
            if (type === 'create') {
                const response = await http.post('/cashflow', payload);
                toast.add({
                    title: 'Success',
                    type: 'success',
                    description: response.data.message ?? 'Transaksi disimpan',
                });
            } else {
                const response = await http.put(`/cashflow/${item.id}`, payload);
                toast.add({
                    title: 'Success',
                    type: 'success',
                    description: response.data.message ?? 'Transaksi diperbarui',
                });
            }
            onSuccess();
        } catch (error) {
            const { message } = parseAxiosError(error);
            toast.add({ title: 'Error', type: 'error', description: message });
        } finally {
            setSubmitting(false);
        }
    };

    const branchItems = branches.map((branch) => ({
        value: String(branch.id),
        label: branch.name,
    }));

    const studentItems = [
        { value: 'none', label: 'Bukan dari Siswa / Umum' },
        ...students.map((student) => ({
            value: String(student.id),
            label: `${student.full_name}${student.registration_number ? ` (${student.registration_number})` : ''}`,
        })),
    ];

    return (
        <FieldGroup>
            <div className="grid gap-4 md:grid-cols-2">
                <Field>
                    <FieldLabel htmlFor="transaction_date">Tanggal</FieldLabel>
                    <Input
                        id="transaction_date"
                        type="date"
                        className="h-10"
                        value={transactionDate}
                        onChange={(event) => setTransactionDate(event.target.value)}
                    />
                </Field>
                <Field>
                    <FieldLabel htmlFor="type">Jenis</FieldLabel>
                    <Select
                        value={flowType}
                        onValueChange={(value) => setFlowType(value ?? 'INCOME')}
                        items={TYPE_OPTIONS}
                    >
                        <SelectTrigger className="h-10">
                            <SelectValue placeholder="Pilih jenis" />
                        </SelectTrigger>
                        <SelectContent>
                            {TYPE_OPTIONS.map((option) => (
                                <SelectItem key={option.value} value={option.value}>
                                    {option.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </Field>
            </div>

            <Field>
                <FieldLabel htmlFor="description">Keterangan</FieldLabel>
                <Input
                    id="description"
                    className="h-10"
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    placeholder="Contoh: Pembayaran SPP bulan November - Budi"
                />
            </Field>

            <div className="grid gap-4 md:grid-cols-2">
                <Field>
                    <FieldLabel htmlFor="amount">Nominal (Rp)</FieldLabel>
                    <Input
                        id="amount"
                        type="number"
                        className="h-10"
                        value={amount}
                        onChange={(event) => setAmount(event.target.value)}
                        placeholder="0"
                    />
                </Field>
                <Field>
                    <FieldLabel htmlFor="category">Kategori</FieldLabel>
                    <Input
                        id="category"
                        className="h-10"
                        value={category}
                        onChange={(event) => setCategory(event.target.value)}
                        placeholder="Pendaftaran / SPP bulanan / Seragam / Buku / Lain-lain"
                    />
                    {flowType === 'INCOME' && (
                        <div className="flex flex-wrap gap-1.5 pt-1.5">
                            {INCOME_CATEGORIES.map((cat) => (
                                <button
                                    key={cat}
                                    type="button"
                                    onClick={() => setCategory(cat)}
                                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors ${
                                        category === cat
                                            ? 'bg-primary text-primary-foreground'
                                            : 'bg-muted hover:bg-muted/80 text-muted-foreground'
                                    }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    )}
                </Field>
            </div>

            {/* Student Relation (New) */}
            <Field>
                <FieldLabel htmlFor="student_id">Siswa yang Membayar (opsional)</FieldLabel>
                <Select
                    value={studentId}
                    onValueChange={(value) => setStudentId(value ?? 'none')}
                    items={studentItems}
                >
                    <SelectTrigger className="h-10">
                        <SelectValue placeholder="Pilih siswa..." />
                    </SelectTrigger>
                    <SelectContent>
                        {studentItems.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                                {option.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </Field>

            <div className="grid gap-4 md:grid-cols-2">
                <Field>
                    <FieldLabel htmlFor="branch_id">Cabang (opsional)</FieldLabel>
                    <Select
                        value={branchId || null}
                        onValueChange={(value) => setBranchId(value ?? '')}
                        items={branchItems}
                    >
                        <SelectTrigger className="h-10">
                            <SelectValue placeholder="Semua cabang" />
                        </SelectTrigger>
                        <SelectContent>
                            {branches.map((branch) => (
                                <SelectItem key={branch.id} value={String(branch.id)}>
                                    {branch.name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </Field>
                <Field>
                    <FieldLabel htmlFor="payment_method">Metode Pembayaran</FieldLabel>
                    <Select
                        value={paymentMethod || null}
                        onValueChange={(value) => setPaymentMethod(value ?? '')}
                        items={PAYMENT_OPTIONS}
                    >
                        <SelectTrigger className="h-10">
                            <SelectValue placeholder="Pilih metode" />
                        </SelectTrigger>
                        <SelectContent>
                            {PAYMENT_OPTIONS.map((option) => (
                                <SelectItem key={option.value} value={option.value}>
                                    {option.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </Field>
            </div>

            <Field>
                <FieldLabel htmlFor="reference">Referensi (opsional)</FieldLabel>
                <Input
                    id="reference"
                    className="h-10"
                    value={reference}
                    onChange={(event) => setReference(event.target.value)}
                    placeholder="No. invoice / bukti transfer"
                />
            </Field>

            <Field>
                <FieldLabel htmlFor="notes">Catatan</FieldLabel>
                <Textarea
                    id="notes"
                    className="min-h-10"
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                    placeholder="Catatan tambahan"
                />
            </Field>

            <Button className="h-10" onClick={onSubmit} disabled={submitting}>
                {submitting ? 'Menyimpan...' : type === 'create' ? 'Simpan' : 'Update'}
            </Button>
        </FieldGroup>
    );
}
