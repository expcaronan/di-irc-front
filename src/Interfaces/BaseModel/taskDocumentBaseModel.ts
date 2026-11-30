import TaskDocumentConsolidatorDto from "../TaskDocumentConsolidatorDto";
import { employeeUserBaseModel } from "./employeeUserBaseModel";
import { taskDocumentAssignedDepartmentBaseModel } from "./taskDocumentAssignedDepartmentBaseModel";
import { taskSupervisorCommentBaseModel } from "./taskSupervisorCommentBaseModel";


export interface taskDocumentBaseModel {
  id: number;
  documentRefNumber: string;
  documentTitle?: string | null;
  documentDescription?: string | null;
  dateCreated: string;
  dueDate: string;
  createdByEmployeeId: number;
  employee?: employeeUserBaseModel | null;
  documentFilePath?: string | null;
  forChiefAction: boolean,
  isActive: boolean;
  registrySectionId:number,
  officeId:number,
  taskDocumentAssignedDepartment?: taskDocumentAssignedDepartmentBaseModel[] | null,
  taskDocumentConsolidatorDto?:TaskDocumentConsolidatorDto
  taskSupervisorComments?:taskSupervisorCommentBaseModel[]
}