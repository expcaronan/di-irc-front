import React, { useState } from 'react'
import { taskDocumentAssignedEmployeeBaseModel } from '../../../../Interfaces/BaseModel/taskDocumentAssignedEmployeeBaseModel'

import HomeFileViewer from '../../../../Pages/Viewer/HomeFileViewer';
import formatMonthDayYear from '../../../../Helpers/formatMonthDayYear';
import HomeFileViewerDetails from '../../../../Pages/Viewer/HomeFileViewerDetails';
import { taskDocumentAssignedDepartmentBaseModel } from '../../../../Interfaces/BaseModel/taskDocumentAssignedDepartmentBaseModel';
import { taskDocumentBaseModel } from '../../../../Interfaces/BaseModel/taskDocumentBaseModel';
import getDocumentWarningColor from '../../../../Helpers/getDocumentWarningColor';
import LongTextPopover from '../../../../Pages/LongTextPopover';
import { taskDocumentForAssignedDeptModel } from '../../../../Interfaces/BaseModel/taskDocumentForAssignedDeptModel';
import { taskDocumentAssDeptModelBase } from '../../../../Interfaces/BaseModel/taskDocumentAssDeptModelBase';
import ShowDetailsModal from './ShowDetailsModal';
interface props{
    documentList:taskDocumentForAssignedDeptModel[]
    employeeId:number,
    deptId:number,
}
function DocumentAssignedTable({documentList,employeeId,deptId}:props) {
console.log(documentList);

const [selectedFile, setSelectedFile] = useState<string | null>(null);
//const [selectedFileDetails, setSelectedFileDetails] = useState<string | null>(null);
const [selectedData, setSelectedData] = useState<taskDocumentAssignedDepartmentBaseModel>();
const [getShowDetails, setGetShowDetails] = useState(false);
const [getShowDetailsData, setGetShowDetailsData] =useState<taskDocumentAssDeptModelBase[]>([]);
const handleViewData = (data: taskDocumentForAssignedDeptModel) => {
       const dataSelect: taskDocumentAssignedDepartmentBaseModel = {
          id: data.id,
          consolidatorDepartmentId: data.consolidatorDepartmentId,
          department: data.department ?? null,
          taskDocumentId: data.taskDocumentId,
          taskDocument: data.taskDocument,
          assignedDate: data.assignedDate,
          dueDate: data.dueDate,
          remarks: data.remarks,
          taskDocumentStatus: data.taskDocumentStatus,
          taskSupervisorComment: data.taskSupervisorComment,
          taskHierarchy: data.taskHierarchy ?? 0,
          isActive: data.isActive,
          assignedToDepartmentId: 0,
          consolidatorEmployeeId: 0
      };
        setSelectedData(dataSelect);
        setSelectedFile(data?.taskDocument?.documentFilePath ?? null)
};

   const closeModal = () => {
        setGetShowDetails(false);
    };
const showDetails = (data: taskDocumentForAssignedDeptModel) => {
        
    //   const dataSelect: taskDocumentAssignedDepartmentBaseModel = {
    //       id: data.id,
    //       consolidatorDepartmentId: data.consolidatorDepartmentId,
    //       department: data.department ?? null,
    //       taskDocumentId: data.taskDocumentId,
    //       taskDocument: data.taskDocument,
    //       assignedDate: data.assignedDate,
    //       dueDate: data.dueDate,
    //       remarks: data.remarks,
    //       taskDocumentStatus: data.taskDocumentStatus,
    //       taskSupervisorComment: data.taskSupervisorComment,
    //       taskHierarchy: data.taskHierarchy ?? 0,
    //       isActive: data.isActive,
    //       assignedToDepartmentId: 0,
    //       consolidatorEmployeeId: 0
    //   };

  
    setGetShowDetailsData(data?.taskDocumentAssignedDepartment ?? [])
    setGetShowDetails(true);
};







  return (
    
         <div className="task-page">
             {getShowDetails && getShowDetailsData?.length > 0 && (
                        <ShowDetailsModal
                            isOpen={getShowDetails}
                            closeModal={closeModal} 
                            documentList={getShowDetailsData}
                          
                        />
                    )} 
          <table id="example" className="table table-striped table-hover">
          <thead className="thead-light text-nowrap">
            <tr>
                <th>Action</th>
                <th>Status</th>
                <th>Due Date</th>
                <th>Section</th>
                <th>Document Ref Number</th>
                <th>Document Title</th>
                <th>Document FilePath</th>
                <th>Date Assigned</th>
                <th>Created By Remarks</th>
                <th>Approver Remarks</th>
                <th>Modified Document File Path</th>
              
            
            </tr>
        </thead>
         <tbody className='position-relative'>
            {documentList?.filter(rowData => rowData != null).map((rowData, rowIndex) => (
                
                <tr key={rowIndex}
                  className={
                    rowData?.taskDocumentStatus?.find(
                                            (a) => a.isActive === true
                                        )?.taskStatusId == 5
                            ? ""
                            : 
                            getDocumentWarningColor(rowData?.taskDocument.dueDate)
                        }
                >
                    <td>{


                        rowData?.taskDocumentStatus?.find(
                                    (a) => a.isActive === true
                                )?.taskStatusId === 6 || 
                        rowData?.taskDocumentStatus?.find(
                                    (a) => a.isActive === true
                                )?.taskStatusId === 4 ||
                        rowData?.taskDocumentStatus?.find(
                                    (a) => a.isActive === true
                                )?.taskStatusId === 3  
                                ?  <a style={{cursor:'pointer'}} 
                                    onClick={() => handleViewData(rowData)} 
                                    type="button"
                                    className="btn btn-sm btn-outline-success me-2">
                                    <i className="bi bi-pencil-square" ></i>
                                    </a> 
                                :""
                        
                        }
                        {
                            <a style={{cursor:'pointer'}} 
                                onClick={() => showDetails(rowData)} 
                                 type="button"
                            className="btn btn-sm btn-outline-primary me-2">
                                <i className="bi bi-ticket-detailed"></i>
                            </a> 
                        }
                       
                    </td>
                    <td
                        style={{
                            backgroundColor:
                                rowData?.taskDocumentStatus?.find(
                                    (a) => a.isActive === true
                                )?.taskStatusId === 2
                                    ? "yellow"
                                    : rowData?.taskDocumentStatus?.find(
                                        (a) => a.isActive === true
                                    )?.taskStatusId === 1
                                        ? "#FFC107" // Amber
                                        : rowData?.taskDocumentStatus?.find(
                                            (a) => a.isActive === true
                                        )?.taskStatusId === 4
                                            ? "#B19CD9"
                                            : rowData?.taskDocumentStatus?.find(
                                                (a) => a.isActive === true
                                            )?.taskStatusId === 5
                                                ? "lightgreen"
                                                : rowData?.taskDocumentStatus?.find(
                                                    (a) => a.isActive === true
                                                )?.taskStatusId === 7
                                                    ? "green"
                                                    : rowData?.taskDocumentStatus?.find(
                                                        (a) => a.isActive === true
                                                    )?.taskStatusId === 6
                                                        ? "#FF474C"
                                                        : "orange",
                        }}
                    >
                        {(rowData?.taskDocumentStatus?.length ?? 0) <= 0
                            ? "Pending"
                            :
                            rowData?.taskDocumentStatus?.find((a) => a.isActive === true)?.taskStatus?.documentStatus
                        }
                    </td>
                    <td>{formatMonthDayYear(rowData?.taskDocument.dueDate)}</td>
                    <td>{rowData?.department?.departmentName}</td>
                    <td>{rowData?.taskDocument?.documentRefNumber}</td>
                    <td>{rowData?.taskDocument?.documentTitle}</td>
                    <td>
                        {rowData?.taskDocument?.documentFilePath && (
                        <button
                        type="button"
                        onClick={() => setSelectedFile(rowData?.taskDocument.documentFilePath ?? null)}
                        className="btn btn-link p-0 text-decoration-underline text-start"
                        >
                        {rowData?.taskDocument.documentFilePath}
                        </button>
                        )}
                        
                    </td >
                      
                    <td>{formatMonthDayYear(rowData?.taskDocument.dateCreated)}</td>
                  
                    <td>
                         <LongTextPopover
                            text={rowData?.remarks}
                            maxWidth="250px"/>
                    </td>

                    <td>
                        <LongTextPopover
                            text={rowData?.taskDocumentStatus?.find((a) => a?.isActive === true)?.taskSupervisorComment?.remarks ?? ''}
                            maxWidth="250px"/>
                       </td>
                    <td>
                        {rowData?.taskDocumentStatus?.find((a) => a.isActive === true)?.documentFilePath && (
                            <button
                            type="button"
                            onClick={() => setSelectedFile(rowData?.taskDocumentStatus?.find((a) => a.isActive === true)?.documentFilePath ?? null)}
                            className="btn btn-link p-0 text-decoration-underline text-start"
                            >
                            {rowData?.taskDocumentStatus?.find((a) => a.isActive === true)?.documentFilePath}
                            </button>
                        )}
                    </td>               
                    {/* <td>{formatDate(rowData.birthDay)}</td>
                    <td>{formatDate(rowData.dateHired)}</td>      */}
                </tr>
                
            ))}
           
           </tbody>
        </table>
        {selectedFile && (
            <HomeFileViewer
                filePath={selectedFile}
                onClose={() => setSelectedFile(null)}
            />
        )}
        {selectedFile && selectedData && (
            <HomeFileViewerDetails
                filePath={selectedFile}
                assignedDocument={selectedData}
                employeeId={employeeId}
                onClose={() => setSelectedFile(null)}
                deptId={deptId}
                taskDocumentId={selectedData.taskDocumentId}
                documentTitle={selectedData?.taskDocument?.documentTitle ?? ""}
            />
        )}
        
        
        </div>  
 
  )
}

export default DocumentAssignedTable