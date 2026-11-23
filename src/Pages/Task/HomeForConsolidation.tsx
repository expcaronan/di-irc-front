import React from 'react'
import EmployeeUserModel from '../../Interfaces/EmployeeUserModel'
import ForConsoliDationQuery from '../../Components/Page/Task/ForConsoliDationQuery'
interface props{
  userDetails:EmployeeUserModel
  empToken:string
}
function HomeForConsolidation({userDetails, empToken}:props) {
  return (
    <div>
        <ForConsoliDationQuery 
        userDetails={userDetails}
        empToken={empToken}
        />
    </div>
  )
}

export default HomeForConsolidation