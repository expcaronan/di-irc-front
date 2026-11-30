export default interface  calendarEventModelWithDeptANdEmp{
    id: number,
    title: string,
    dateStart: string,
    dateEnd: string,
    timeStart: string | null,
    timeEnd: string | null,
    color: string,
    createdByEmployeeId:number
    departmentIds:number[],
    employeeIds:number[],
}


