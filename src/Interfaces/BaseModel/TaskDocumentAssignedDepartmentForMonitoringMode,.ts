import departmentModel from "./departmentModel";
import { taskDocumentAssignedDepartmentBaseModel } from "./taskDocumentAssignedDepartmentBaseModel";
import { taskDocumentBaseModel } from "./taskDocumentBaseModel";
import { taskDocumentStatusBaseModel } from "./taskDocumentStatusBaseModel";
import { taskSupervisorCommentBaseModel } from "./taskSupervisorCommentBaseModel";

export interface taskDocumentAssignedDepartmentForMonitoringModel {
  id: number;
  assignedToDepartmentId:number;
  consolidatorEmployeeId:number,
  consolidatorDepartmentId:number,
  department?: departmentModel | null;
  taskDocumentId: number;
  taskDocument:taskDocumentBaseModel;
  assignedDate: string;
  dueDate: string;
  remarks: string;
  taskDocumentAssignedDepartment?: taskDocumentAssignedDepartmentBaseModel[] | null;
  taskDocumentStatus:taskDocumentStatusBaseModel[] | null;
  taskSupervisorComment: taskSupervisorCommentBaseModel | null;
  isActive: boolean;
}