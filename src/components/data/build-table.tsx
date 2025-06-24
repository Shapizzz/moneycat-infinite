'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

import { useSelection } from '@/hooks/use-selection';
import { object } from 'zod';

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
}

// export interface Fields extends Array<Field>{}

// interface TableProps {
//   count?: number;
//   page?: number;
//   rows?: Field[];
//   rowsPerPage?: number;
// }

export function BuildTable<T>({
  columns,
  data,
  count = 0,
  page = 0,
  rowsPerPage = 0,
}: TableProps<T>) {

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
              >
                {column.header}
              </TableCell>
            ))}
            </TableRow>
          </TableHead>
          <TableBody>
          {data.length > 0 ? (
            data.map((item, rowIndex) => (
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
                {/* {emptyMessage} */}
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


// export function BuildTable({
//   columns,
//   data,
//   count = 0,
//   rows = [],
//   page = 0,
//   rowsPerPage = 0,
// }: TableProps, Headers: Headers[], Fields: Fields[]): React.JSX.Element {

//   return (
//     <Card>
//       <Box sx={{ overflowX: 'auto' }}>
//         <Table sx={{ minWidth: '800px' }}>
//           <TableHead>
//             <TableRow>
//               {/* <TableCell>{Fields.header}</TableCell> */}
//               <TableCell>{Headers[0]}</TableCell>
//               <TableCell>{Headers[1]}</TableCell>
//               <TableCell>{Headers[2]}</TableCell>
//               <TableCell>{Headers[3]}</TableCell>
//               <TableCell>{Headers[4]}</TableCell>
//               <TableCell>{Headers[5]}</TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {rows.map((row) => {
//               return (
//                 <TableRow>
//                   <TableCell>{row.periodStart}</TableCell>
//                   <TableCell>{row.periodEnd}</TableCell>
//                   <TableCell>{row.employer}</TableCell>
//                   <TableCell>{row.status}</TableCell>
//                   <TableCell>{row.medPlan}</TableCell>
//                   <TableCell>{row.dentPlan}</TableCell>
//                   <TableCell>{row.hourBank}</TableCell>
//                 </TableRow>
//               );
//             })}
//           </TableBody>
//         </Table>
//       </Box>
//       <Divider />
//       <TablePagination
//         component="div"
//         count={count}
//         onPageChange={noop}
//         onRowsPerPageChange={noop}
//         page={page}
//         rowsPerPage={rowsPerPage}
//         rowsPerPageOptions={[5, 10, 25]}
//       />
//     </Card>
//   );
// }
