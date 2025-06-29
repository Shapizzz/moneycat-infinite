'use client';

import * as React from 'react';
import type { Metadata } from 'next';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Download as DownloadIcon } from '@phosphor-icons/react/dist/ssr/Download';
import { Plus as PlusIcon } from '@phosphor-icons/react/dist/ssr/Plus';
import { Upload as UploadIcon } from '@phosphor-icons/react/dist/ssr/Upload';

import { EligFilters } from '@/components/dashboard/eligibility/eligibility-filters';
import { BuildTable } from '@/components/data/build-table';
import { Cols } from '@/components/data/build-table';
import { useState, useEffect } from 'react';

interface Fields {
    description: string;
    date: string;
    amount: string;
    spending_category_name: number;
}

export default function Page(): React.JSX.Element {
    const [tableData, setTableData] = useState<Fields[]>([]);
    const [loading, setLoading] = useState(true);
    const page = 0;
    const rowsPerPage = 20;

    // Define data columns being displayed here. Cols interface comes from build-table.tsx
    const tableColumns: Cols<Fields>[] = [
        // { key: 'payment_id', header: 'ID' },
        { key: 'date', header: 'Date' },
        { key: 'description', header: 'Description' },
        { key: 'amount', header: 'Amount' },
        { key: 'spending_category_name', header: 'Category' },
    ];

    useEffect(() => {
        async function fetchData() {
            try {
                setLoading(true);

                const response = await fetch('/api/mysql/payment-history');
                const results = await response.json();
                
                const mappedResults = results.map((result: any) => ({
                    // payment_id: result.payment_id,
                    date: new Date(result.date).toLocaleDateString(),
                    description: result.description,
                    amount: formatDollars(result.amount), // Convert string to number
                    spending_category_name : result.spending_category_name,
                }));
                setTableData(mappedResults);
            } catch (err) {
                console.error('Error fetching data:', err);
            } finally {
                setLoading(false);
            }
        }
        
        fetchData();
    }, []);

    if (loading) {
        return <div>Loading data...</div>;
    }

    // Client-side pagination
    const paginatedData = applyPagination(tableData, page, rowsPerPage);

    return (
        <Stack spacing={3}>
        <Stack direction="row" spacing={3}>
            <Stack spacing={1} sx={{ flex: '1 1 auto' }}>
            <Typography variant="h4">Payments History</Typography>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                <Button color="inherit" startIcon={<UploadIcon fontSize="var(--icon-fontSize-md)" />}>
                Import
                </Button>
                <Button color="inherit" startIcon={<DownloadIcon fontSize="var(--icon-fontSize-md)" />}>
                Export
                </Button>
            </Stack>
            </Stack>
            <div>
            <Button startIcon={<PlusIcon fontSize="var(--icon-fontSize-md)" />} variant="contained">
                Add
            </Button>
            </div>
        </Stack>
        <EligFilters />
            <BuildTable
                columns={tableColumns}
                data={tableData}
                count={tableData.length}
                page={page}
                rowsPerPage={rowsPerPage}
            />
        </Stack>
    );
}

function applyPagination(rows: Fields[], page: number, rowsPerPage: number): Fields[] {
  return rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
}

function formatDollars(amount: number | string): string {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(num);
}