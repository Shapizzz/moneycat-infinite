'use client';

import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Checkbox from '@mui/material/Checkbox';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import dayjs from 'dayjs';

import { useSelection } from '@/hooks/use-selection';

function noop(): void {
  // do nothing
}

export interface Eligibility {
  periodStart: string;
  periodEnd: string;
  employer: string;
  status: string;
  medPlan: string;
  dentPlan: string;
  hourBank: number;
}

interface EligTableProps {
  count?: number;
  page?: number;
  rows?: Eligibility[];
  rowsPerPage?: number;
}

export function EligTable({
  count = 0,
  rows = [],
  page = 0,
  rowsPerPage = 0,
}: EligTableProps): React.JSX.Element {
  const rowIds = React.useMemo(() => {
    return rows.map((eligibility) => eligibility.periodStart);
  }, [rows]);

  const { selectAll, deselectAll, selectOne, deselectOne, selected } = useSelection(rowIds);

  const selectedSome = (selected?.size ?? 0) > 0 && (selected?.size ?? 0) < rows.length;
  const selectedAll = rows.length > 0 && selected?.size === rows.length;

  return (
    <Card>
      <Box sx={{ overflowX: 'auto' }}>
        <Table sx={{ minWidth: '800px' }}>
          <TableHead>
            <TableRow>
              <TableCell>Period Start</TableCell>
              <TableCell>Period End</TableCell>
              <TableCell>Employer</TableCell>
              <TableCell>Eligibility Status</TableCell>
              <TableCell>Med Plan</TableCell>
              <TableCell>Dental Plan</TableCell>
              <TableCell>Hour Bank</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => {
              const isSelected = selected?.has(row.periodStart);

              return (
                <TableRow>
                  <TableCell>{row.periodStart}</TableCell>
                  <TableCell>{row.periodEnd}</TableCell>
                  <TableCell>{row.employer}</TableCell>
                  <TableCell>{row.status}</TableCell>
                  <TableCell>{row.medPlan}</TableCell>
                  <TableCell>{row.dentPlan}</TableCell>
                  <TableCell>{row.hourBank}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Box>
      <Divider />
      <TablePagination
        component="div"
        count={count}
        onPageChange={noop}
        onRowsPerPageChange={noop}
        page={page}
        rowsPerPage={rowsPerPage}
        rowsPerPageOptions={[5, 10, 25]}
      />
    </Card>
  );
}
