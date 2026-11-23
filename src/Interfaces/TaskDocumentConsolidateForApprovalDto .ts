export interface TaskDocumentConsolidateForApprovalDto {
    taskdocumentconsolidatorsId: number;
    approverId: number;
    approverFullName: string;
    remarks?: string | null;
    dateApproved?: string | null;
    documentRefNumber?:string | null;
}