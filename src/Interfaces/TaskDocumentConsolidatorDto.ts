export default interface TaskDocumentConsolidatorDto {
  id: number;
  taskDocumentId: number;
  employeeId: number;
  departmentId: number;
  dateConsolidated: string;
  documentPath: string;
  remarks: string;
  statusId: number;
  documentStatus: string;
  fullName: string;
  departmentName: string;

  approverId:0,
  approverFullName:"", 
  approverRemarks:"",
  approverDateApproved:""


}