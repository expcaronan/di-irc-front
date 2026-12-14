import React, { useEffect, useState } from 'react'
import Sidebar from './Sidebar'
import { useGetApprovalCountQuery } from '../../Api/taskDocumentApi';
import EmployeeUserModel from '../../Interfaces/EmployeeUserModel';
import signalRService from '../../Helpers/SignalR/SignalRService';
import MainLoader from '../Common/MainLoader';
import apiResponse from '../../Interfaces/apiResponse';
import approvalCountModel from '../../Interfaces/BaseModel/approvalCountModel';
interface props{
  roleId?:number
  departmentId?:number
  empId?:number 
}

function Home({roleId,departmentId,empId}:props) {
  
//const [noBioCount, setNoBioCount] = useState<number>(0);
const [approvalCount, setApprovalCount] = useState<approvalCountModel | null>(null);
//const [leaveApprovalCount, setLeaveApprovalCount] = useState<number>(0);
const { data, isLoading, refetch} = useGetApprovalCountQuery(
  { deptId:departmentId ?? 0,
    empId:empId ?? 0
  });
const [loading, setLoading] = useState(false);



useEffect(() => {
  const handleMessage = (message: any) => {
    console.log(message);
    if(message?.priority == "Normal"){
      refetch();
    }
    if (message?.message == "TaskDocumentStatusIsApprovedCount") {
      refetch();
         //console.log(message);
        //setApprovalCount(p => p + Number(message?.taskCount))
        //setNoBioCount(p => p + Number(message?.bioCount))
         //console.log(Number(message.documentId));
    }else{
         return;
    }
  };
  signalRService.onReceiveMessageCount(handleMessage);
  
}, [refetch]);

 

useEffect(() => {
    if (!isLoading && data) {
      //console.log(data.result);
        setApprovalCount(data?.result as approvalCountModel);
      
    }
}, [data, isLoading]);

return (
<div className='container '>   
{
  !isLoading && approvalCount ?  <Sidebar roleId={roleId ?? 0} 
                        countApp={approvalCount} 
                        /> : <MainLoader/>
} 
</div>
)
}

export default Home