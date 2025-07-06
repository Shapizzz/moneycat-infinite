'use client';

import * as React from 'react';
import type { Metadata } from 'next';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Budget } from '@/components/dashboard/overview/budget';
import { BuildTable } from '@/components/data/build-table';
import AddIncomeModal from '@/components/data/input-income';
import { SxProps, Theme } from '@mui/material/styles';
import { Cols } from '@/components/data/build-table';
import { Fields } from '@/components/data/input-income';
import { useState, useEffect } from 'react';


export default function Page(): React.JSX.Element {
    const [tableData, setTableData] = useState<Fields[]>([]);
    const [loading, setLoading] = useState(true);
    const page = 0;
    const rowsPerPage = 20;

    const tableColumns: Cols<Fields>[] = [
        { key: 'date', header: 'Date' },
        { key: 'description', header: 'Description' },
        { key: 'amount', header: 'Amount' },
        { key: 'type', header: 'Type' },
        { key: 'tax_year', header: 'Tax Year' },
        { key: 'state', header: 'State' },
        { key: 'fed_taxable', header: 'Fed Taxable?' },
        { key: 'state_taxable', header: 'State Taxable?' },
        { key: 'fed_wth', header: 'Fed Withholding' },
        { key: 'state_wth', header: 'State Withholding' },
    ];

    useEffect(() => {
        async function fetchData() {
            try {
                setLoading(true);

                const response = await fetch('/api/mysql/fetch-income');
                const results = await response.json();
                
                const mappedResults = results.map((result: any) => ({
                amount: result.amount,
                description: result.description,
                date: new Date(result.date).toLocaleDateString(),
                tax_year: result.tax_year,
                fed_taxable: result.fed_taxable,
                state_taxable: result.state_taxable,
                fed_wth: formatDollars(result.fed_wth),
                state_wth: formatDollars(result.state_wth),
                state: result.state,
                type: result.type,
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
            <Typography variant="h4">Income History</Typography>
            </Stack>
            <div>
            <AddIncomeModal />
            </div>
        </Stack>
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