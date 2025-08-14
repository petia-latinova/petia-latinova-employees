'use client';

import { useState } from 'react';
import Papa, { ParseResult } from 'papaparse';
import EmployeePairsGrid from '../components/EmployeePairsGrid';
import { EmployeeRecord, EmployeePair } from '../types';
import { findPairs } from '../utils/findPairs';
import { parseDate } from '@/utils/parseDate';

export default function HomePage() {
  const [pairs, setPairs] = useState<EmployeePair[]>([]);
  const serverLocale: string = process.env.NEXT_PUBLIC_LOCALE || 'en-US';
  const [fileName, setFileName] = useState("No file chosen");

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      return;
    }
    setFileName(file.name);

    Papa.parse(file, {
      header: false,
      skipEmptyLines: true,
      complete: (results: ParseResult<string[]>) => {
        let rows: string[][] = results.data as string[][];

        const firstRow = rows[0];
        const hasHeader = firstRow[0] === "EmpID" && firstRow[1] === "ProjectID";
        if (hasHeader) {
          rows = rows.slice(1);
        }

        const data: EmployeeRecord[] = rows.map((row) => ({
          EmpID: row[0],
          ProjectID: row[1],
          DateFrom: parseDate(row[2], row[3], serverLocale),
          DateTo: parseDate(row[3], row[2], serverLocale),
        }));

        setPairs(findPairs(data));
      },
    });
  };

  return (
   <div className="flex min-h-screen flex-col items-center justify-center p-8">
      <h1 className="mb-4 text-2xl font-bold">Pair of employees who have worked together</h1>
      <label
        className="
          inline-flex
          items-center
          justify-between
          gap-4
          cursor-pointer
          rounded-lg
          border
          border-gray-300
          bg-white
          px-4
          py-2
          mb-4
          text-gray-700
          shadow-sm
          hover:bg-gray-100
          focus-within:ring-1
          focus-within:ring-gray-300
          focus:outline-none
          w-64
          relative
        "
      >
        <span>Choose File</span>
        <span className="text-gray-500 text-sm truncate">{fileName}</span>
        <input
          type="file"
          accept=".csv"
          onChange={handleFile}
          className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
        />
      </label>

      {pairs.length > 0 && <EmployeePairsGrid data={pairs} />}
    </div>
  );
}
