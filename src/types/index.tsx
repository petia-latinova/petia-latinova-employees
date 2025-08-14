import { Moment } from "moment";

export interface EmployeeRecord {
  EmpID: string;
  ProjectID: string;
  DateFrom: Moment;
  DateTo: Moment;
}

export interface EmployeePair {
  EmpID1: string;
  EmpID2: string;
  ProjectID: string;
  DaysWorked: number;
}
