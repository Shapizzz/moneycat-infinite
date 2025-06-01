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

export const metadata = { title: `Generic Table | Dashboard | ${config.site.name}` } satisfies Metadata;

interface Fields {
    id: number,
    periodStart: string,
    periodEnd: string,
    employer: string,
    status: string,
    medPlan: string, 
    dentPlan: string,
    hourBank: Number,
}

export default function Page(): React.JSX.Element {
  
    const EligColumns: Cols<Fields>[] = [
        { key: 'id', header: 'ID'},
        { key: 'periodStart', header: 'Period Start'},
        { key: 'periodEnd', header: 'Period End'},
        { key: 'employer', header: 'Employer'},
        { key: 'status', header: 'Eligibility Status'},
        { key: 'medPlan', header: 'Med Plan'},
        { key: 'dentPlan', header: 'Dental Plan'},
        { key: 'hourBank', header: 'Hour Bank'},
    ];

    const eligibility: Fields[] = [
    {
        id: 1,
        periodStart: '6/1/2025',
        periodEnd: '6/30/2025',
        employer: 'DinkDoink Scam Co',
        status: 'ELIGIBLE',
        medPlan: 'KAISER',
        dentPlan: 'DELTA',
        hourBank: 200
    },
    {
        id: 2,
        periodStart: '6/1/2025',
        periodEnd: '6/30/2025',
        employer: 'DinkDoink Scam Co',
        status: 'ELIGIBLE',
        medPlan: 'KAISER',
        dentPlan: 'DELTA',
        hourBank: 200
    },
    ];

    const page = 0;
    const rowsPerPage = 10;
    const paginatedElig = applyPagination(eligibility, page, rowsPerPage);

    return (
        <Stack spacing={3}>
        <Stack direction="row" spacing={3}>
            <Stack spacing={1} sx={{ flex: '1 1 auto' }}>
            <Typography variant="h4">Generic Table Test</Typography>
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
            columns = {EligColumns}
            data = {eligibility}
            count={paginatedElig.length}
            page={page}
            rowsPerPage={rowsPerPage}
        />
        </Stack>
    );
}

function applyPagination(rows: Fields[], page: number, rowsPerPage: number): Fields[] {
  return rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
}
