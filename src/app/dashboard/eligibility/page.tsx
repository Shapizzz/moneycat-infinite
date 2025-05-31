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
import { EligTable } from '@/components/dashboard/eligibility/eligibility-table';
import type { Eligibility } from '@/components/dashboard/eligibility/eligibility-table';

export const metadata = { title: `Eligibility History | Dashboard | ${config.site.name}` } satisfies Metadata;

const eligibility = [
  {
    periodStart: '6/1/2025',
    periodEnd: '6/30/2025',
    employer: 'DinkDoink Scam Co',
    status: 'ELIGIBLE',
    medPlan: 'KAISER',
    dentPlan: 'DELTA',
    hourBank: 200
  },
  {
    periodStart: '6/1/2025',
    periodEnd: '6/30/2025',
    employer: 'DinkDoink Scam Co',
    status: 'ELIGIBLE',
    medPlan: 'KAISER',
    dentPlan: 'DELTA',
    hourBank: 200
  },
  {
    periodStart: '6/1/2025',
    periodEnd: '6/30/2025',
    employer: 'DinkDoink Scam Co',
    status: 'ELIGIBLE',
    medPlan: 'KAISER',
    dentPlan: 'DELTA',
    hourBank: 200
  },
  {
    periodStart: '6/1/2025',
    periodEnd: '6/30/2025',
    employer: 'DinkDoink Scam Co',
    status: 'ELIGIBLE',
    medPlan: 'KAISER',
    dentPlan: 'DELTA',
    hourBank: 200
  },
  {
    periodStart: '6/1/2025',
    periodEnd: '6/30/2025',
    employer: 'DinkDoink Scam Co',
    status: 'ELIGIBLE',
    medPlan: 'KAISER',
    dentPlan: 'DELTA',
    hourBank: 200
  },
  {
    periodStart: '6/1/2025',
    periodEnd: '6/30/2025',
    employer: 'DinkDoink Scam Co',
    status: 'ELIGIBLE',
    medPlan: 'KAISER',
    dentPlan: 'DELTA',
    hourBank: 200
  },
  {
    periodStart: '6/1/2025',
    periodEnd: '6/30/2025',
    employer: 'DinkDoink Scam Co',
    status: 'ELIGIBLE',
    medPlan: 'KAISER',
    dentPlan: 'DELTA',
    hourBank: 200
  },
  {
    periodStart: '6/1/2025',
    periodEnd: '6/30/2025',
    employer: 'DinkDoink Scam Co',
    status: 'ELIGIBLE',
    medPlan: 'KAISER',
    dentPlan: 'DELTA',
    hourBank: 200
  },

  {
    periodStart: '6/1/2025',
    periodEnd: '6/30/2025',
    employer: 'DinkDoink Scam Co',
    status: 'ELIGIBLE',
    medPlan: 'KAISER',
    dentPlan: 'DELTA',
    hourBank: 200
  },
  {
    periodStart: '6/1/2025',
    periodEnd: '6/30/2025',
    employer: 'DinkDoink Scam Co',
    status: 'ELIGIBLE',
    medPlan: 'KAISER',
    dentPlan: 'DELTA',
    hourBank: 200
  },
  {
    periodStart: '6/1/2025',
    periodEnd: '6/30/2025',
    employer: 'DinkDoink Scam Co',
    status: 'ELIGIBLE',
    medPlan: 'KAISER',
    dentPlan: 'DELTA',
    hourBank: 200
  },
  {
    periodStart: '6/1/2025',
    periodEnd: '6/30/2025',
    employer: 'DinkDoink Scam Co',
    status: 'ELIGIBLE',
    medPlan: 'KAISER',
    dentPlan: 'DELTA',
    hourBank: 200
  },
] satisfies Eligibility[];

export default function Page(): React.JSX.Element {
    const page = 0;
    const rowsPerPage = 10;
    const paginatedElig = applyPagination(eligibility, page, rowsPerPage);
  
    return (
        <Stack spacing={3}>
        <Stack direction="row" spacing={3}>
            <Stack spacing={1} sx={{ flex: '1 1 auto' }}>
            <Typography variant="h4">Eligibility History</Typography>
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
        <EligTable
            count={paginatedElig.length}
            page={page}
            rows={paginatedElig}
            rowsPerPage={rowsPerPage}
        />
        </Stack>
    );
}

function applyPagination(rows: Eligibility[], page: number, rowsPerPage: number): Eligibility[] {
  return rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
}
