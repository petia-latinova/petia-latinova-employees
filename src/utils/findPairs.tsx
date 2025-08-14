import { EmployeeRecord, EmployeePair } from '../types';
import moment from 'moment';

export function findPairs(records: EmployeeRecord[]): EmployeePair[] {
  const pairs: EmployeePair[] = [];

  for (let i = 0; i < records.length; i++) {
    for (let j = i + 1; j < records.length; j++) {
      const row1 = records[i];
      const row2 = records[j];

      if (row1.ProjectID === row2.ProjectID && row1.EmpID !== row2.EmpID) {
        const start = moment.max(moment(row1.DateFrom), moment(row2.DateFrom));
        const end = moment.min(moment(row1.DateTo), moment(row2.DateTo));
        const diff = end.diff(start, 'days');

        if (diff > 0) {
          pairs.push({
            EmpID1: row1.EmpID,
            EmpID2: row2.EmpID,
            ProjectID: row1.ProjectID,
            DaysWorked: diff,
          });
        }
      }
    }
  }

  return pairs;
}
