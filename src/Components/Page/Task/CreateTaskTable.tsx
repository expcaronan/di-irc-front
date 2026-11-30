import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { taskDocumentBaseModel } from '../../../Interfaces/BaseModel/taskDocumentBaseModel';
import formatDate from '../../../Helpers/formatDate';
import HomeFileViewer from '../../../Pages/Viewer/HomeFileViewer';
import { taskDocumentAssignedDepartmentBaseModel } from '../../../Interfaces/BaseModel/taskDocumentAssignedDepartmentBaseModel';
import TaskHandleApproveModal from './Actions/TaskHandleApproveModal';
import TaskHandleDisApproveModal from './Actions/TaskHandleDisApproveModal';
import './CreateTaskTable.css';
import TaskHandleDeleteModal from './Actions/TaskHandleDeleteModal';
import LongTextPopover from '../../../Pages/LongTextPopover';
import TaskDocumentConsolidatorDto from '../../../Interfaces/TaskDocumentConsolidatorDto';
import TaskDocumentStatusConsolidateModal from './Actions/TaskDocumentStatusConsolidateModal';
import TaskHandleApprovedConsolidator from './Actions/TaskHandleApprovedConsolidator';
import EmployeeUserModel from '../../../Interfaces/EmployeeUserModel';
import TaskHandleDisApprovedConsolidator from './Actions/TaskHandleDisApprovedConsolidator';
import TaskConsolidatedApprovedByModal from './Actions/TaskConsolidatedApprovedByModal';


interface props{
    userDetails:EmployeeUserModel
    taskDocumentList:taskDocumentBaseModel[]
    employeeId:number
    empToken:string
    deptId:number
    designationName:string
}

function CreateTaskTable({userDetails,taskDocumentList,employeeId, empToken,deptId,designationName}:props) {
    console.log(taskDocumentList);
   
    const [isModalOpenA, setIsModalOpenA] = useState(false);
    const [isModalOpenD, setIsModalOpenD] = useState(false);
    const [isModalOpenConsolidate, setIsModalOpenConsolidate] = useState(false);
    const [isModalOpenConsolidateApprove, setIsModalOpenConsolidateApprove] = useState(false);
    const [isModalOpenConsolidateDisApprove, setIsModalOpenConsolidateDisApprove] = useState(false);
    const [isModalOpenDelete, setIsModalOpenDelete] = useState(false);
    const [isModalOpenEdit, setIsModalOpenEdit] = useState(false);
    const [getDeptId, setGetDeptId] = useState(0);
    const [getTaskHierarchy, setGetTaskHierarchy] = useState(0);
    const [taskDocumentConsolidatorData,setTaskDocumentConsolidatorData] = useState<TaskDocumentConsolidatorDto>()
    const [taskDocumentConsolidatorDataForApproval,setTaskDocumentConsolidatorDataForApproval] = useState<TaskDocumentConsolidatorDto>()
         const [dateCheck, setDateCheck] = useState("");
          const [approverName, setApproverName] = useState("");
          const [approverRemarks, setApproverRemarks] = useState("");
        const [isModalOpenApprover, setIsModalOpenApprover] = useState(false);
     const closeModal = () => {
        setIsModalOpenA(false);
        setIsModalOpenD(false);
        setIsModalOpenDelete(false);
        setIsModalOpenEdit(false);
        setIsModalOpenConsolidate(false);
        setIsModalOpenConsolidateDisApprove(false);
        setIsModalOpenConsolidateApprove(false);
        setIsModalOpenApprover(false);
    };
   
    const [selectedTaskDocument, setSelectedTaskDocument] = useState<taskDocumentBaseModel>();
    const [isNotClick, setIsNotClick] = useState(false);
    const navigate = useNavigate();

    const handleAddTask = async () => {
        setIsNotClick(true);
            navigate("/task/create/form");
        setIsNotClick(false);
    }
     const handleShowModal = ((data:taskDocumentBaseModel) =>{
        setIsNotClick(true);
            navigate("/task/create/assignedDepartment", {
            state: {
                taskDocument: data,
                employeeId: employeeId,
            }
        });
        
        setIsNotClick(false);
    })
    const handleShowModalConsolidate = (data:TaskDocumentConsolidatorDto, documentRefNumber:string) => {
        setIsModalOpenConsolidate(true);
        setTaskDocumentConsolidatorData(data);
        setGetDocumentRefNumber(documentRefNumber)
    }
      const handleEdit = ((data:taskDocumentBaseModel)=>{
         setIsModalOpenEdit(true);
         
            navigate("/task/edit/taskDocument", {
            state: {
                taskDocument: data,
                employeeId: employeeId,
            }
        });
        setIsModalOpenEdit(false);

    })
   

    const [expandedRows, setExpandedRows] = useState<number[]>([]);

        const toggleRow = (id: number) => {
            setExpandedRows(prev =>
                prev.includes(id)
                    ? prev.filter(rowId => rowId !== id)
                    : [...prev, id]
            );
    };
    const [selectedFile, setSelectedFile] = useState<string | null>(null);
    const [taskDocumentStatusId, setTaskDocumentStatusId] = useState(0)
    const [getTaskDocumentId, setGetTaskDocumentId] = useState(0);
    const [getDocumentRefNumber, setGetDocumentRefNumber] = useState("");
    const [getDueDate, setGetDueDate] = useState("");

    const handleApprovedConsolidator = ((data:TaskDocumentConsolidatorDto,documentRefNumber:string)=>{
        setTaskDocumentConsolidatorDataForApproval(data)
        setGetDocumentRefNumber(documentRefNumber)
        setIsModalOpenConsolidateApprove(true)
    })
    const handleDisApprovedConsolidator = ((data:TaskDocumentConsolidatorDto,documentRefNumber:string)=>{
        setTaskDocumentConsolidatorDataForApproval(data)
        setGetDocumentRefNumber(documentRefNumber)
        setIsModalOpenConsolidateDisApprove(true)
    })

    const handleApproved = ((id:number, taskDocumentId:number,deptId:number,documentRefNumber:string, dueDate:string, taskHierarchy:number)=>{
        console.log(dueDate);
         setIsModalOpenA(true);
         setTaskDocumentStatusId(id)
         setGetTaskDocumentId(taskDocumentId)
         setGetDeptId(deptId)
         setGetDocumentRefNumber(documentRefNumber)
         setGetDueDate(dueDate)
         setGetTaskHierarchy(taskHierarchy);

    })
    const handleDisApproved = ((id:number,taskDocumentId:number, deptId:number, documentRefNumber:string, dueDate:string,taskHierarchy:number )=>{
         setIsModalOpenD(true);
         setTaskDocumentStatusId(id)
         setGetTaskDocumentId(taskDocumentId)
         setGetDeptId(deptId)
         setGetDocumentRefNumber(documentRefNumber)
         setGetDueDate(dueDate)
         setGetTaskHierarchy(taskHierarchy);
    })
 
    const handleDelete = ((id:number)=>{
         setIsModalOpenDelete(true);
         setGetTaskDocumentId(id)
    })
    const handleShowModalApprover = (dateCheck:string, approverName:string, approverRemarks:string) => {
        setIsModalOpenApprover(true);
        setDateCheck(dateCheck);
        setApproverName(approverName);
        setApproverRemarks(approverRemarks);
    }
  
const subscribeToPush = async () => {
  try {
    const registration = await navigator.serviceWorker.ready;

    // Replace this with your actual VAPID PUBLIC key.
    const vapidPublicKey = "BPG8cKBv_gtCtqN6_pDCzZ9tV-uafrdB541GrRkxMhQBsgrw2JlMh6ZYWDA8CnSlGThXCU1iKITZfMV7wdzxdUY";

    const base64ToUint8Array = (base64String: string) => {
      const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
      const base64 = (base64String + padding)
        .replace(/-/g, "+")
        .replace(/_/g, "/");

      const rawData = window.atob(base64);

      return Uint8Array.from(rawData, (char) => char.charCodeAt(0));
    };

    const subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: base64ToUint8Array(vapidPublicKey),
    });

    console.log("Push subscription created:", subscription.toJSON());
  } catch (error) {
    console.error("Push subscription failed:", error);
  }
};
const savePushSubscription = async (accessToken: string) => {

 
    const Token = accessToken
    ? JSON.parse(accessToken).replace(/^"|"$/g, "")
    : null;
    
    const registration = await navigator.serviceWorker.ready;

    // Reuse the existing subscription whenever possible.
    const subscription =
        await registration.pushManager.getSubscription();

    if (!subscription) {
        throw new Error(
            "No push subscription exists. Subscribe to push first."
        );
    }
try {
const response = await fetch(
"https://localhost:44341/api/pushsubscription",
{
method: "POST",
headers: {
"Content-Type": "application/json",
Authorization: `Bearer ${Token}`
},
body: JSON.stringify(subscription.toJSON())
}
);

console.log("HTTP status:", response.status);

const responseText = await response.text();
console.log("API response:", responseText);

if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${responseText}`);
}

console.log("Push subscription saved successfully.");


} catch (error) {
console.error("Push subscription request failed:", error);
}

};
const testPushNotification = async (accessToken: string) => {
try {


    const Token = accessToken
    ? JSON.parse(accessToken).replace(/^"|"$/g, "")
    : null;

    if (!Token || typeof Token !== "string") {
        alert("JWT token not found in stored login data.");
        return;
    }
    // Use the employee ID belonging to the subscribed employee.
    const employeeId = 8;

    const response = await fetch(
        `https://localhost:44341/api/PushSubscription/test/${employeeId}`,
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${Token}`,
                "Content-Type": "application/json"
            }
        }
    );

    const responseText = await response.text();

    if (!response.ok) {
        throw new Error(
            `HTTP ${response.status}: ${responseText}`
        );
    }

    const result = responseText
        ? JSON.parse(responseText)
        : {};

    console.log("Push notification test result:", result);

    alert(
        `API response: ${result.message ?? "Request completed"}\n` +
        `Employee ID: ${result.employeeId ?? employeeId}\n` +
        `Notifications sent: ${result.sent ?? 0}`
    );
} catch (error) {
    console.error("Test push notification failed:", error);

    alert(
        error instanceof Error
            ? error.message
            : "Failed to test push notification."
    );
}


};


  return (
   <div>
        {
            isModalOpenDelete && 
            <> <TaskHandleDeleteModal 
            isOpen={isModalOpenDelete} closeModal={closeModal} 
            taskDocumentId={getTaskDocumentId} />
            </>
        }
        {
            isModalOpenD && taskDocumentStatusId && getTaskHierarchy &&
            <> <TaskHandleDisApproveModal 
            isOpen={isModalOpenD} closeModal={closeModal} 
            taskDocumentStatusId={taskDocumentStatusId} 
            employeeId={employeeId}
            deptId={getDeptId}
            taskDocumentId={getTaskDocumentId}
            documentRefNumber={getDocumentRefNumber}
            dueDate={getDueDate}
            taskHierarchy={getTaskHierarchy}
            />
            </>
        }
        {
            isModalOpenA && taskDocumentStatusId && getTaskHierarchy &&
            <> <TaskHandleApproveModal 
            isOpen={isModalOpenA} closeModal={closeModal} 
            taskDocumentStatusId={taskDocumentStatusId} employeeId={employeeId}
            deptId={getDeptId}
            taskDocumentId={getTaskDocumentId}
            documentRefNumber={getDocumentRefNumber}
            dueDate={getDueDate}
            taskHierarchy={getTaskHierarchy}
            />
            </>
        }
        {
            isModalOpenConsolidate && taskDocumentConsolidatorData &&
            <> <TaskDocumentStatusConsolidateModal 
            isOpen={isModalOpenConsolidate} closeModal={closeModal} 
            taskDocumentConsolidator ={taskDocumentConsolidatorData}
            documentRefNumber={getDocumentRefNumber}
            employeeId={employeeId}
            
            />
            </> 
        }
        {
            isModalOpenConsolidateApprove && taskDocumentConsolidatorDataForApproval &&
            <> <TaskHandleApprovedConsolidator 
            isOpen={isModalOpenConsolidateApprove} closeModal={closeModal} 
            userDetails ={userDetails}
            documentRefNumber={getDocumentRefNumber}
            dataConsolidate={taskDocumentConsolidatorDataForApproval}
            />
            </>
            
        }
        {
            isModalOpenConsolidateDisApprove && taskDocumentConsolidatorDataForApproval &&
            <> <TaskHandleDisApprovedConsolidator 
            isOpen={isModalOpenConsolidateDisApprove} closeModal={closeModal} 
            userDetails ={userDetails}
            documentRefNumber={getDocumentRefNumber}
            dataConsolidate={taskDocumentConsolidatorDataForApproval}
            />
            </>
        }
        {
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
                        <button
                            onClick={() => handleAddTask()}
                            disabled={isNotClick}
                            className="btn btn-outline-primary"
                            style={{ width: "200px" }}
                        >
                            Create Task
                        </button>
                    </div>
                </div>
                {/* <div className="d-flex gap-5 mb-3">
                    <div className="col-auto">
                        <button
                            onClick={() => subscribeToPush()}
                            disabled={isNotClick}
                            className="btn btn-outline-primary"
                            style={{ width: "200px" }}
                        >
                            Create Push
                        </button>
                    </div>
                </div>
                <div className="d-flex gap-5 mb-3">
                    <div className="col-auto">
                        <button
                            onClick={() => savePushSubscription(empToken)}
                            disabled={isNotClick}
                            className="btn btn-outline-primary"
                            style={{ width: "200px" }}
                        >
                            Create Notifications
                        </button>
                    </div>
                </div> */}
                 {/* <div className="d-flex gap-5 mb-3">
                    <div className="col-auto">
                        <button
                            onClick={() => testPushNotification(empToken)}
                            disabled={isNotClick}
                            className="btn btn-outline-primary"
                            style={{ width: "200px" }}
                        >
                            Push Notifications
                        </button>
                    </div>
                </div> */}
        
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
    {taskDocumentList?.map((rowData, rowIndex) => {
        const activeStatuses =
        rowData.taskDocumentAssignedDepartment
            ?.flatMap(dept => dept.taskDocumentStatus ?? [])
            .filter(status => status.isActive) ?? [];

        const hasStatus = (id: number) =>
            activeStatuses.some(s => s.taskStatusId === id);

        const rowClass = hasStatus(4) || rowData.taskDocumentConsolidatorDto?.statusId === 4 ? "action-approaching" : "";
        const isExpanded = expandedRows.includes(rowData.id);

        return (
            <React.Fragment key={rowData.id}>

                {/* ============================= */}
                {/* PARENT ROW                     */}
                {/* ============================= */}

               <tr
                    className={
                     rowClass
                       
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

                        {


                            rowData.taskDocumentAssignedDepartment
                                ?.find(dept =>
                                    dept.taskDocumentStatus?.some(status => status.isActive)
                                )
                                ?.taskDocumentStatus
                                ?.find(status => status.isActive)
                                ?.taskStatusId !== 5 != null
                                ?    <a className="btn btn-sm btn-outline-danger me-2"
                                style={{ cursor: "pointer" }}
                                onClick={() => handleDelete(rowData.id)}
                            >
                                <i className="bi bi-trash text-danger"></i>
                            </a>
                                : ""
                                
                        }

                        {
                             rowData.taskDocumentAssignedDepartment
                                ?.find(dept =>
                                    dept.taskDocumentStatus?.some(status => status.isActive)
                                )
                                ?.taskDocumentStatus
                                ?.find(status => status.isActive)
                                ?.taskStatusId !== 5
                                ?    <a
                                style={{ cursor: "pointer" }}
                                onClick={() => handleEdit(rowData)}
                                className="btn btn-sm btn-outline-success me-2"
                            >
                                <i className="bi bi-pencil"></i>
                            </a>
                                : ""
                            
                        }
                     
                       {
                        rowData.forChiefAction && (() => {
                            const hasHeadOrChief =
                            /head|chief/i.test(designationName ?? "");

                            return (
                            <a
                                className={`btn btn-outline-secondary ${
                                !hasHeadOrChief ? "disabled" : ""
                                }`}
                                style={{
                                cursor: hasHeadOrChief ? "pointer" : "not-allowed",
                                opacity: hasHeadOrChief ? 1 : 0.5,
                                pointerEvents: hasHeadOrChief ? "auto" : "none",
                                }}
                                onClick={() => {
                                if (hasHeadOrChief) {
                                    handleShowModal(rowData);
                                }
                                }}
                                aria-disabled={!hasHeadOrChief}
                                title={
                                hasHeadOrChief
                                    ? "Take action"
                                    : "Only a Head or Chief can take action"
                                }
                            >
                                <i className="bi bi-exclamation-diamond"></i>
                            </a>
                            );
                        })()
                        }
                       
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
                                                  
                                                      {(() => {
                                                                const consolidator = rowData?.taskDocumentConsolidatorDto;

                                                                if (!consolidator || consolidator.statusId !== 4) {
                                                                    
                                                                    return null;
                                                                }

                                                                return (
                                                                    <>
                                                                      <button
                                                                        type="button"
                                                                        className="btn btn-sm btn-outline-primary me-2"
                                                                        onClick={() =>
                                                                            handleApprovedConsolidator(
                                                                                consolidator,
                                                                                rowData.documentRefNumber
                                                                            )
                                                                        }
                                                                        >
                                                                        <i className="bi bi-check-circle"></i>
                                                                    </button>
                                                                      <button
                                                                        type="button"
                                                                        className="btn btn-sm btn-outline-danger"
                                                                        onClick={() => handleDisApprovedConsolidator(
                                                                                    consolidator,
                                                                                    rowData.documentRefNumber
                                                                                )
                                                                                }
                                                                    >
                                                                    <i className="bi bi-x-circle"></i>
                                                                    </button>
                                                                    </>
                                                                  
                                                                    
                                                                );
                                                            })()}

                                                      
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
                                                        <button
                                                            type="button"
                                                            className="btn btn-sm btn-outline-primary me-2"
                                                            onClick={() => handleApproved(
                                                                        dept.taskDocumentStatus?.find(
                                                                        (a) => a.isActive === true)?.id ?? 0, 
                                                                        dept.taskDocumentId,
                                                                        dept?.assignedToDepartmentId ?? 0,
                                                                        rowData?.documentRefNumber ?? "",
                                                                        rowData?.dueDate ?? "",
                                                                        dept?.taskHierarchy ?? 0)
                                                                    }
                                                        >
                                                        <i className="bi bi-check-circle"></i>
                                                        </button>
                                                         <button
                                                            type="button"
                                                            className="btn btn-sm btn-outline-danger"
                                                            onClick={() => handleDisApproved(
                                                                        dept.taskDocumentStatus?.find(
                                                                        (a) => a.isActive === true)?.id ?? 0,
                                                                        dept.taskDocumentId,
                                                                        dept?.assignedToDepartmentId ?? 0,
                                                                        rowData?.documentRefNumber ?? "",
                                                                        rowData?.dueDate ?? "",
                                                                        dept?.taskHierarchy ?? 0
                                                                    )
                                                                    }
                                                        >
                                                        <i className="bi bi-x-circle"></i>
                                                        </button>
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
         {/* <tbody style={{whiteSpace:'nowrap'}} className='position-relative'>
            {taskDocumentList.map((rowData, rowIndex) => (
                <tr key={rowIndex}>
                    <td>
                         <a style={{cursor:'pointer'}} 
                         onClick={() => handleDelete(rowData.id)}>
                            <i className="bi bi-trash"></i></a> 
                    </td>
                    <td>{rowData?.documentRefNumber}</td>
                    <td>{rowData?.documentDescription}</td>
                    <td>{rowData?.documentTitle}</td>
                    <td>{rowData?.documentFilePath}</td>
                
                    <td>{formatDate(rowData.dueDate)}</td>
                    <td>{formatDate(rowData.dateCreated)}</td>     
                </tr>
                
                
            ))}
           
           </tbody> */}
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

export default CreateTaskTable