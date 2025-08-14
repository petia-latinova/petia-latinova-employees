'use client';

import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { EmployeePair } from '../types';

interface Props {
  data: EmployeePair[];
}

export default function EmployeePairsGrid({ data }: Props) {
  const columns: GridColDef[] = [
    { field: 'EmpID1', headerName: 'Employee #1', width: 150 },
    { field: 'EmpID2', headerName: 'Employee #2', width: 150 },
    { field: 'ProjectID', headerName: 'Project ID', width: 150 },
    { field: 'DaysWorked', headerName: 'Days Worked', width: 150 },
  ];

  const rows = data.map((row, index) => ({ id: index, ...row }));

  return (
    <div style={{ height: '60%', width: '35%' }}>
      <DataGrid rows={rows} columns={columns} />
    </div>
  );
}
