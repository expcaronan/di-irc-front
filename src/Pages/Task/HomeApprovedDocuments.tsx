import React from 'react'
import EmployeeUserModel from '../../Interfaces/EmployeeUserModel'
import DocumentApprovedQuery from '../../Components/Page/Task/HomeMonitoringPage/DocumentApprovedQuery'
import DocumentApprovedQueryNew from '../../Components/Page/Task/HomeMonitoringPage/DocumentApprovedQueryNew'
interface props{
  userDetails:EmployeeUserModel
  empToken:string
}
function HomeApprovedDocuments({userDetails, empToken}:props) {
  return (
    <div>
        <DocumentApprovedQueryNew userDetails={userDetails} empToken={empToken}/>
    </div>
  )
}

export default HomeApprovedDocuments