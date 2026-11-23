import React, { useEffect, useState } from 'react'
import CreateTaskTable from './CreateTaskTable'

import { taskDocumentBaseModel } from '../../../Interfaces/BaseModel/taskDocumentBaseModel';
import MainLoader from '../../Common/MainLoader';
import { useGetAllTaskDocumentsWithAssignedDepartmentCreatedByQuery } from '../../../Api/taskDocumentApi';
import signalRService from '../../../Helpers/SignalR/SignalRService';
import EmployeeUserModel from '../../../Interfaces/EmployeeUserModel';
interface props{
  userDetails:EmployeeUserModel
  employeeId:number
  empToken:string
  deptId:number
  designationName:string
}
function CreateTask({userDetails,employeeId,empToken,deptId,designationName}:props) {
  const {data,isLoading, refetch} = useGetAllTaskDocumentsWithAssignedDepartmentCreatedByQuery(deptId);
  const [taskDocumentList, setTaskDocumentList] = useState<taskDocumentBaseModel[]>([]);

  useEffect(() => {
    if (data && !isLoading) {
      //console.log(data.result);
      setTaskDocumentList(data.result);
    }
  }, [data, isLoading]);


useEffect(() => {
  const handleMessage = (message: any) => {
    //console.log(message);
    if (message?.message === "TaskDocumentStatusIsApproved" && message?.empRoleId <= 2) {
        refetch()
    }else{
         return;
    }
  };
  signalRService.onReceiveMessage(handleMessage);
  
}, [refetch]);


  
if (isLoading) {
  return <MainLoader />; 
}


  return (
    <div >
       <CreateTaskTable
        userDetails={userDetails}
        taskDocumentList={taskDocumentList}
        employeeId={employeeId}
        empToken={empToken}
        deptId={deptId}
        designationName={designationName}
      />
    </div>
  )
}

export default CreateTask