import React from 'react'
import CreateTask from '../../Components/Page/Task/CreateTask'
import EmployeeUserModel from '../../Interfaces/EmployeeUserModel'
interface props{
  userDetails:EmployeeUserModel
  employeeId:number
  empToken:string
  deptId:number
  designationName:string
}
function HomeCreateTask({userDetails,employeeId,empToken, deptId,designationName}:props) {
  console.log(designationName);
  return (
    <div>
      <CreateTask userDetails={userDetails} employeeId={employeeId} empToken={empToken} deptId={deptId} designationName={designationName}/>
    </div>
  )
}

export default HomeCreateTask