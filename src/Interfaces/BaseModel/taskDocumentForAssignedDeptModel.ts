import departmentModel from "./departmentModel";
import { taskDocumentAssDeptModelBase } from "./taskDocumentAssDeptModelBase";
import { taskDocumentBaseModel } from "./taskDocumentBaseModel";
import { taskDocumentStatusBaseModel } from "./taskDocumentStatusBaseModel";
import { taskSupervisorCommentBaseModel } from "./taskSupervisorCommentBaseModel";

export interface taskDocumentForAssignedDeptModel {
    id: number;
    consolidatorDepartmentId:number,
    department?: departmentModel | null;
    taskDocumentId: number;
    taskDocument:taskDocumentBaseModel;
    assignedDate: string;
    dueDate: string;
    remarks: string;
    taskDocumentAssignedDepartment?: taskDocumentAssDeptModelBase[] | null;
    taskDocumentStatus:taskDocumentStatusBaseModel[] | null;
    taskSupervisorComment: taskSupervisorCommentBaseModel | null;
    taskHierarchy:number;
    isActive: boolean;
}