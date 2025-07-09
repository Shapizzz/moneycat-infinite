'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import { formatDollars } from '@/lib/formatting/formatDollars';

function noop(): void {
  // do nothing
}

export interface Cols<T> {
  key: string,
  header: string,
  format?: string
  render?: (item: T) => React.ReactNode;
}

export interface TableProps<T> {
    columns: Cols<T>[];
    data: T[];
    count?: number;
    page?: number;
    rowsPerPage?: number;
    sortColumn?: string; 
    sortDirection?: 'asc' | 'desc'; 
    onSort?: (columnKey: string) => void; 
}

export function BuildTable<T>({
  columns,
  data,
  count = 0,
  page = 0,
  rowsPerPage = 0,
  sortColumn = columns[0]?.key, // default to first column
  sortDirection = 'asc',
  onSort,
}: TableProps<T>) {

  // Sort the data based on the current sortColumn and sortDirection
  const sortedData = React.useMemo(() => {
    if (!sortColumn) return data;
    
    return [...data].sort((a, b) => {
      const aValue = (a as Record<string, any>)[sortColumn];
      const bValue = (b as Record<string, any>)[sortColumn];
      
      // Handle basic comparison
      if (aValue < bValue) {
        return sortDirection === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortDirection === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [data, sortColumn, sortDirection]);

  const handleSort = (columnKey: string) => {
    if (onSort) {
      onSort(columnKey);
    }
  };

  return (
    <Card>
      <Box sx={{ overflowX: 'auto' }}>
        <Table sx={{ minWidth: '800px' }}>
          <TableHead>
            <TableRow>
            {columns.map((column) => (
              <TableCell
                key={column.key}
                scope="col"
                sortDirection={sortColumn === column.key ? sortDirection : false}
                sx={{ cursor: 'pointer' }}
              >
                <TableSortLabel
                  active={sortColumn === column.key}
                  direction={sortColumn === column.key ? sortDirection : 'asc'}
                  onClick={() => handleSort(column.key)}
                >
                  {column.header}
                </TableSortLabel>
              </TableCell>
            ))}
            </TableRow>
          </TableHead>
          <TableBody>
          {sortedData.length > 0 ? (
            sortedData.map((item, rowIndex) => (
              <TableRow key={rowIndex}>
                {columns.map((column) => (
                  <TableCell sx={{ alignItems: 'center' }} key={`${rowIndex}-${column.key}`}>
                    {column.render 
                      ? column.render(item) 
                      : (item as Record<string, any>)[column.key]}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className="px-6 py-4 text-center text-gray-500">
              </td>
            </tr>
          )}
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