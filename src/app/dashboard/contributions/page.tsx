'use client';

import * as React from 'react';
import type { Metadata } from 'next';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Download as DownloadIcon } from '@phosphor-icons/react/dist/ssr/Download';
import { Plus as PlusIcon } from '@phosphor-icons/react/dist/ssr/Plus';
import { Upload as UploadIcon } from '@phosphor-icons/react/dist/ssr/Upload';
import dayjs from 'dayjs';

import { config } from '@/config';
import { EligFilters } from '@/components/dashboard/eligibility/eligibility-filters';
import { BuildTable } from '@/components/data/build-table';
import { Cols } from '@/components/data/build-table';
import { useState, useEffect } from 'react';
import { FundSelect } from '@/components/dashboard/contributions/fund-select';

// export const metadata = { title: `Fetched Table | Dashboard | ${config.site.name}` } satisfies Metadata;

interface Fields {
    id: number;
    name: string;
    email: string;
    phone: string;
    username: string;
    website: string;
}

export default function Page(): React.JSX.Element {
    const [tableData, setTableData] = useState<Fields[]>([]);
    const page = 0;
    const rowsPerPage = 20;

    // Define data columns being displayed here. Cols interface comes from build-table.tsx
    const tableColumns: Cols<Fields>[] = [
        { key: 'id', header: 'ID' },
        { key: 'name', header: 'Name' },
        { key: 'email', header: 'Email' },
        { key: 'phone', header: 'Phone' },
        { key: 'username', header: 'Username' },
        { key: 'website', header: 'Website' },
    ];

    useEffect(() => {
        async function fetchData() {
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/users');
                const users = await response.json();
                const mappedUsers: Fields[] = users.map((user: any) => ({
                    // Map values to data columns here.
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    phone: user.phone,
                    username: user.username,
                    website: user.website
                }));
                setTableData(mappedUsers);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        }
        
        fetchData();
    }, []);

    // Client-side pagination
    const paginatedData = applyPagination(tableData, page, rowsPerPage);

    return (
        <Stack spacing={3}>
        <Stack direction="row" spacing={3}>
            <Stack spacing={1} sx={{ flex: '1 1 auto' }}>
            <Typography variant="h4">Contributions History</Typography>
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
        <Stack>
            <FundSelect />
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
