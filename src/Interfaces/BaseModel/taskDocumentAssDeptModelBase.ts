import departmentModel from "./departmentModel";
import { taskDocumentBaseModel } from "./taskDocumentBaseModel";
import { taskDocumentStatusBaseModel } from "./taskDocumentStatusBaseModel";
import { taskSupervisorCommentBaseModel } from "./taskSupervisorCommentBaseModel";

export interface taskDocumentAssDeptModelBase {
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
  taskDocumentStatus:taskDocumentStatusBaseModel[] | null;
  taskSupervisorComment: taskSupervisorCommentBaseModel | null;
  isActive: boolean;
  taskHierarchy?:number | 0;
}