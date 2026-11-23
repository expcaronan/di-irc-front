import React, { useEffect, useState } from 'react'
import EmployeeUserModel from '../../../Interfaces/EmployeeUserModel'
import { useGetConsolidatorForApprovalQuery } from '../../../Api/taskDocumentApi'
import { taskDocumentBaseModel } from '../../../Interfaces/BaseModel/taskDocumentBaseModel'
import MainLoader from '../../Common/MainLoader'
import ForConsoliDationTable from './ForConsoliDationTable'
import signalRService from '../../../Helpers/SignalR/SignalRService'
interface props{
  userDetails:EmployeeUserModel
  empToken:string
}
function ForConsoliDationQuery({userDetails, empToken}:props) {
    const [loading, setLoading] = useState(false);
    const {data, isLoading, refetch} = useGetConsolidatorForApprovalQuery({
        employeeId:userDetails.employeeId,
        departmentId:userDetails.departmentId
    })
  const [taskDocumentData, setTaskDocumentData] = useState<taskDocumentBaseModel[]>([]);

useEffect(() => {
    setLoading(true);
    if (data && !isLoading) {
      //console.log(data.result);
      setTaskDocumentData(data.result);
    }
    setLoading(false);
}, [data, isLoading]);

useEffect(() => {
  const handleMessage = (message: any) => {
    if (message?.message === "ForConsolidationResults") {
        if(taskDocumentData != null){
          refetch()
        }else{
           setLoading(true);
          if (data && !isLoading) {
            //console.log(data.result);
            setTaskDocumentData(data.result);
          }
          setLoading(false);
        }
    }else{
         return;
    }
  };
  signalRService.onReceiveMessageConsolidator(handleMessage);
  
}, [refetch]);

  return (
    <div>
        {
            loading ? <MainLoader/> :   
            <ForConsoliDationTable 
            userDetails={userDetails}
            empToken={empToken}
            taskDocumentData={taskDocumentData}    />
        }    
         
       
    </div>
  )
}

export default ForConsoliDationQuery