import React, { useState } from 'react'
import EmployeeUserModel from '../../../Interfaces/EmployeeUserModel'
import { taskDocumentBaseModel } from '../../../Interfaces/BaseModel/taskDocumentBaseModel'
import HomeFileViewer from '../../../Pages/Viewer/HomeFileViewer'
import formatDate from '../../../Helpers/formatDate'
import LongTextPopover from '../../../Pages/LongTextPopover'
import { taskDocumentAssignedDepartmentBaseModel } from '../../../Interfaces/BaseModel/taskDocumentAssignedDepartmentBaseModel'
import TaskDocumentConsolidatorDto from '../../../Interfaces/TaskDocumentConsolidatorDto'
import TaskDocumentStatusConsolidateModal from './Actions/TaskDocumentStatusConsolidateModal'
import TaskConsolidatedApprovedByModal from './Actions/TaskConsolidatedApprovedByModal'
interface props{
  userDetails:EmployeeUserModel
  empToken:string
  taskDocumentData:taskDocumentBaseModel[] 
}
function ForConsoliDationTable({userDetails, empToken,taskDocumentData}:props) {
    console.log(taskDocumentData);
  
    const [getDocumentRefNumber, setGetDocumentRefNumber] = useState("");
    const [isModalOpenConsolidate, setIsModalOpenConsolidate] = useState(false);
    const [isModalOpenApprover, setIsModalOpenApprover] = useState(false);
    const [taskDocumentConsolidatorData,setTaskDocumentConsolidatorData] = useState<TaskDocumentConsolidatorDto>()
    const [dateCheck, setDateCheck] = useState("");
    const [approverName, setApproverName] = useState("");
    const [approverRemarks, setApproverRemarks] = useState("");

    const closeModal = () => {
        setIsModalOpenConsolidate(false);
        setIsModalOpenApprover(false)
    };
    const handleShowModalConsolidate = (data:TaskDocumentConsolidatorDto, documentRefNumber:string) => {
            setIsModalOpenConsolidate(true);
            setTaskDocumentConsolidatorData(data);
            setGetDocumentRefNumber(documentRefNumber)
        }
    const handleShowModalApprover = (dateCheck:string, approverName:string, approverRemarks:string) => {
        setIsModalOpenApprover(true);
        setDateCheck(dateCheck);
        setApproverName(approverName);
        setApproverRemarks(approverRemarks);
    }
    const [selectedFile, setSelectedFile] = useState<string | null>(null);
    const [expandedRows, setExpandedRows] = useState<number[]>([]);
    
    const toggleRow = (id: number) => {
        setExpandedRows(prev =>
            prev.includes(id)
                ? prev.filter(rowId => rowId !== id)
                : [...prev, id]
        );
    };
  return (
  <div>
        {
            isModalOpenConsolidate && taskDocumentConsolidatorData &&
            <> <TaskDocumentStatusConsolidateModal 
            isOpen={isModalOpenConsolidate} closeModal={closeModal} 
            taskDocumentConsolidator ={taskDocumentConsolidatorData}
            documentRefNumber={getDocumentRefNumber}
            employeeId={userDetails.employeeId}
            />
            </>
        }{
            isModalOpenApprover && 
            <> <TaskConsolidatedApprovedByModal 
            isOpen={isModalOpenApprover} closeModal={closeModal} 
            DateCheck={formatDate(dateCheck)}
            Remarks={approverRemarks}
            Approver={approverName}
            />
            </>
        }
        {/* table */}
        <div className="task-container">
                <div className="d-flex gap-5 mb-3">
                    <div className="col-auto">
                        
                    </div>
                </div>
          
          <div className="task-page">
              <table id="example" className="table table-striped table-hover">
          <thead className="thead-light text-nowrap">
            <tr >
                <th></th>
                <th>Document Ref Number</th>
                 {/*  <th>Document Description</th>*/}
                <th>Document Title</th>
                <th>Document File Path</th>
                <th>Due Date</th>
                <th>Created Date</th>
            </tr>
        </thead>
        <tbody className="position-relative">
    {taskDocumentData?.map((rowData, rowIndex) => {

        const isExpanded = expandedRows.includes(rowData.id);

        return (
            <React.Fragment key={rowData.id}>

                {/* ============================= */}
                {/* PARENT ROW                     */}
                {/* ============================= */}

               <tr
                    className={
                        rowData.taskDocumentAssignedDepartment
                            ?.find(dept =>
                                dept.taskDocumentStatus?.some(status => status.isActive)
                            )
                            ?.taskDocumentStatus
                            ?.find(status => status.isActive)
                            ?.taskStatusId === 4
                            ? "action-approaching"
                            :  rowData.taskDocumentAssignedDepartment
                            ?.find(dept =>
                                dept.taskDocumentStatus?.some(status => status.isActive)
                            )
                            ?.taskDocumentStatus
                            ?.find(status => status.isActive)
                            ?.taskStatusId === 5 
                            ?""
                            :
                            ""
                    }
                >
                    <td>

                        <button
                            type="button"
                            className="btn btn-sm btn-outline-primary me-2"
                            onClick={() => toggleRow(rowData.id)}
                        >
                            <i
                                className={
                                    isExpanded
                                        ? "bi bi-chevron-down"
                                        : "bi bi-chevron-right"
                                }
                            ></i>
                        </button>

                     
                      


                    </td>

                    <td>
                        {rowData?.documentRefNumber}
                    </td>

                    {/* <td>
                        {rowData?.documentDescription}
                    </td> */}

                    <td>
                        {rowData?.documentTitle}
                    </td>

                    <td>
                         {rowData.documentFilePath && (
                        <a
                            type="button"
                            className="btn btn-sm btn-primary"
                            onClick={() =>
                                setSelectedFile(rowData.documentFilePath ?? null)
                            }
                        >
                            {rowData.documentFilePath}
                        </a>
                        )}
                    </td>

                    <td>
                        {formatDate(rowData.dueDate)}
                    </td>

                    <td>
                        {formatDate(rowData.dateCreated)}
                    </td>

                </tr>


                {/* ============================= */}
                {/* CHILD ROW                      */}
                {/* ============================= */}

                {isExpanded && (
                    <>
                       <tr>
                          <td colSpan={6}>
                                <div className="p-3 bg-light">

                                <h6 className="mb-3">
                                   Consolidator
                                </h6>

                                <table className="table table-sm table-bordered mb-0">

                                    <thead>
                                        <tr>
                                            <th>Actions</th>
                                            <th>Status</th>
                                            <th>Consolidator</th>
                                            <th>Remarks</th>
                                            <th>Document Path</th>
                                            <th>Date Submit</th>
                                           
                                        </tr>
                                    </thead>

                                    <tbody>
                                            {rowData.taskDocumentConsolidatorDto && (
                                                <tr key={rowData.taskDocumentConsolidatorDto.id}>
                                                    <td>
                                                      {
                                                        (rowData.taskDocumentAssignedDepartment?.length ?? 0) > 0 &&
                                                        rowData.taskDocumentAssignedDepartment?.every(x => {
                                                            const activeStatuses = x.taskDocumentStatus?.filter(
                                                                y => y.isActive === true
                                                            ) ?? [];

                                                            return activeStatuses.length > 0 &&
                                                                activeStatuses.every(y => y.taskStatusId === 5);
                                                            })
                                                            ? 
                                                            <>
                                                            <a
                                                                type="button"
                                                                className="btn btn-sm btn-primary"
                                                                onClick={() => {
                                                                   rowData?.taskDocumentConsolidatorDto && 
                                                                   handleShowModalConsolidate(rowData?.taskDocumentConsolidatorDto, rowData.documentRefNumber);
                                                                }}
                                                            >
                                                                <i className="bi bi-exclamation-diamond"></i>
                                                            </a>
                                                            </> 
                                                            : ""
                                                    }
                                                    {
                                                        rowData?.taskDocumentConsolidatorDto && rowData?.taskDocumentConsolidatorDto?.approverId > 0 &&
                                                         <a
                                                                type="button"
                                                                className="btn btn-sm btn-secondary ms-1"
                                                                onClick={() => {
                                                                   rowData?.taskDocumentConsolidatorDto && 
                                                                     handleShowModalApprover(
                                                                        rowData.taskDocumentConsolidatorDto.approverDateApproved,
                                                                        rowData.taskDocumentConsolidatorDto.approverFullName,
                                                                        rowData.taskDocumentConsolidatorDto.approverRemarks
                                                                    )
                                                                }}
                                                            >
                                                                <i className="bi bi-check-square"></i>
                                                              
                                                            </a>
                                                      
                                                    }
                                                 
                                                    </td>
                                                  <td
                                                        style={{
                                                            backgroundColor:
                                                                    rowData.taskDocumentConsolidatorDto.statusId === 3
                                                                    ? "yellow"
                                                                    :rowData.taskDocumentConsolidatorDto.statusId === 1
                                                                    ? "#FFC107" // Amber
                                                                    : rowData.taskDocumentConsolidatorDto.statusId === 4
                                                                    ? "#B19CD9"
                                                                    : rowData.taskDocumentConsolidatorDto.statusId === 5
                                                                    ? "lightgreen"
                                                                    : rowData.taskDocumentConsolidatorDto.statusId === 7
                                                                    ? "green"
                                                                    : rowData.taskDocumentConsolidatorDto.statusId === 6
                                                                    ? "#FF474C"
                                                                    : "orange",
                                                        }}>
                                                        {rowData.taskDocumentConsolidatorDto.documentStatus}
                                                    </td>

                                                    <td>
                                                        {rowData.taskDocumentConsolidatorDto.departmentId > 0
                                                            ? rowData.taskDocumentConsolidatorDto.departmentName
                                                            : rowData.taskDocumentConsolidatorDto.fullName}
                                                    </td>

                                                    <td>
                                                        <LongTextPopover
                                                            text={rowData.taskDocumentConsolidatorDto.remarks ?? ""}
                                                            maxWidth="250px"
                                                        />
                                                    </td>

                                                   

                                                    <td>
                                                         {  rowData.taskDocumentConsolidatorDto?.documentPath  && (
                                                        <a
                                                            type="button"
                                                            className="btn btn-sm btn-primary"
                                                            onClick={() =>
                                                                setSelectedFile(rowData.taskDocumentConsolidatorDto?.documentPath ?? null)
                                                            }
                                                        >
                                                            {  rowData.taskDocumentConsolidatorDto?.documentPath }
                                                        </a>
                                                        )}
                                                      
                                                    </td>
                                                      <td>
                                                        {formatDate(rowData.taskDocumentConsolidatorDto.dateConsolidated)}
                                                    </td>

                                                </tr>
                                            )}

                                    </tbody>

                                </table>

                            </div>
                        </td>
                    </tr>

                    <tr>
                        {/* Empty space for first column */}
                     <td>

                     </td>

                        <td colSpan={7}>

                            <div className="p-3 bg-light">

                                <h6 className="mb-3">
                                    Assigned Section
                                </h6>

                                <table className="table table-sm table-bordered mb-0">

                                    <thead>
                                        <tr>
                                            <th>Actions</th>
                                            <th>Department</th>
                                            <th>Status</th>
                                            <th>Remarks</th>
                                            <th>Date Assigned</th>
                                            <th>Assigned Comments</th>
                                            <th>Modified File</th>
                                            <th>Date Submit</th>
                                        </tr>
                                    </thead>

                                    <tbody>

                                        {rowData.taskDocumentAssignedDepartment?.map(
                                            (dept: taskDocumentAssignedDepartmentBaseModel) => (

                                                <tr key={dept.id}>

                                                    <td>{
                                                        (dept.taskDocumentStatus?.find(
                                                                        (a) => a.isActive === true
                                                                    )?.taskStatusId === 4) && <>
                                                        {/* <button
                                                            type="button"
                                                            className="btn btn-sm btn-outline-primary me-2"
                                                            onClick={() => handleApproved(
                                                                        dept.taskDocumentStatus?.find(
                                                                        (a) => a.isActive === true)?.id ?? 0, dept.taskDocumentId,
                                                                        dept?.assignedToDepartmentId ?? 0,
                                                                        dept?.taskDocument?.documentRefNumber ?? "",
                                                                        rowData?.dueDate ?? "")
                                                                    }
                                                        >
                                                        <i className="bi bi-check-circle"></i>
                                                        </button> */}
                                                         {/* <button
                                                            type="button"
                                                            className="btn btn-sm btn-outline-danger"
                                                            onClick={() => handleDisApproved(
                                                                        dept.taskDocumentStatus?.find(
                                                                        (a) => a.isActive === true)?.id ?? 0,
                                                                        dept.taskDocumentId,
                                                                        dept?.assignedToDepartmentId ?? 0,
                                                                        rowData?.documentRefNumber ?? "",
                                                                        rowData?.dueDate ?? ""
                                                                    )
                                                                    }
                                                        >
                                                        <i className="bi bi-x-circle"></i>
                                                        </button> */}
                                                        </>
                                                        }
                                                    </td>

                                                    <td>
                                                        {dept.department?.departmentName}
                                                    </td>

                                                  <td
                                                        style={{
                                                            backgroundColor:
                                                                dept.taskDocumentStatus?.find(
                                                                    (a) => a.isActive === true
                                                                )?.taskStatusId === 3
                                                                    ? "yellow"
                                                                    : dept.taskDocumentStatus?.find(
                                                                        (a) => a.isActive === true
                                                                    )?.taskStatusId === 1
                                                                    ? "#FFC107" // Amber
                                                                    : dept.taskDocumentStatus?.find(
                                                                        (a) => a.isActive === true
                                                                    )?.taskStatusId === 4
                                                                    ? "#B19CD9"
                                                                    : dept.taskDocumentStatus?.find(
                                                                        (a) => a.isActive === true
                                                                    )?.taskStatusId === 5
                                                                    ? "lightgreen"
                                                                    : dept.taskDocumentStatus?.find(
                                                                        (a) => a.isActive === true
                                                                    )?.taskStatusId === 7
                                                                    ? "green"
                                                                    : dept.taskDocumentStatus?.find(
                                                                        (a) => a.isActive === true
                                                                    )?.taskStatusId === 6
                                                                    ? "#FF474C"
                                                                    : "orange",
                                                        }}
                                                        >
                                                        {(dept.taskDocumentStatus?.length ?? 0) <= 0
                                                            ? "Pending"
                                                            : 
                                                            dept.taskDocumentStatus?.find((a) => a.isActive === true)?.taskStatus?.documentStatus  
                                                        }
                                                    </td>
                                                   <td>
                                                    {/* <button type="button" className="btn btn-secondary" 
                                                            data-container="body" data-toggle="popover" 
                                                            data-placement="bottom" 
                                                            data-content="Vivamus
                                                            sagittis lacus vel augue laoreet rutrum faucibus.">
                                                            Popover on bottom
                                                    </button> */}
                                                       <LongTextPopover
                                                        text={dept?.remarks}
                                                        maxWidth="250px"/>
                                                    </td>

                                                    <td>
                                                        {formatDate(
                                                            dept?.assignedDate
                                                        )}
                                                    </td>
                                                    <td>
                                                        {(dept?.taskDocumentStatus?.length ?? 0) <= 0
                                                            ? ""
                                                            :
                                                             <LongTextPopover
                                                                text={dept?.taskDocumentStatus?.find((a) => a.isActive === true)?.assignedRemarks ?? ''}
                                                                maxWidth="250px"/> 
                                                           
                                                        }
                                                    </td>
                                                    <td>
                                                        {dept?.taskDocumentStatus?.find((a) => a.isActive === true)?.documentFilePath && (
                                                        <a
                                                            type="button"
                                                            className="btn btn-sm btn-primary"
                                                            onClick={() =>
                                                                setSelectedFile(dept.taskDocumentStatus?.find((a) => a.isActive === true)?.documentFilePath ?? null)
                                                            }
                                                        >
                                                            {dept?.taskDocumentStatus?.find((a) => a.isActive === true)?.documentFilePath}
                                                        </a>
                                                        )}
                                                    </td>
                                                    <td>
                                                       
                                                        {formatDate(dept?.taskDocumentStatus?.find((a) => a.isActive === true)?.dateUpdate ?? '')}
                                                     
                                                    </td>

                                                </tr>

                                            )
                                        )}

                                    </tbody>

                                </table>

                            </div>

                        </td>

                    </tr>
                    </>
                 
                )}
                
            </React.Fragment>
        );
    })}
</tbody>
  
            </table>
          </div>
      
    
            {selectedFile && (
            <HomeFileViewer
                filePath={selectedFile}
                onClose={() => setSelectedFile(null)}
            />
            )}
        </div>
    </div>
  )
}

export default ForConsoliDationTable