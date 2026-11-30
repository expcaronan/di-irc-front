import calendarEventDepartmentModel from "./CalendarModel/calendarEventDepartmentModel";
import calendarEventEmployeeModel from "./CalendarModel/calendarEventEmployeeModel";

export interface calendarEventModel {
  id: number;
  title: string;
  dateStart: string;
  dateEnd: string;
  timeStart?: string;
  timeEnd?: string;
  color: EventColor;
  createdByEmployeeId:number;
  calendarEventDepartments:calendarEventDepartmentModel[];
  calendarEventEmployees:calendarEventEmployeeModel[];

}

type EventColor = "blue" | "pink" | "green" | "orange" | "purple" | "gray";