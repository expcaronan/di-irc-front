import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Link } from "react-router-dom";
import './SideBar.css';
import baseUrlString from '../../Api/baseUrlString';
import DownloadModal from './DownloadModal';
import approvalCountModel from '../../Interfaces/BaseModel/approvalCountModel';

interface props{
  roleId:number
  countApp:approvalCountModel

}

function Sidebar({roleId,countApp}:props) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const closeModal = () => {
  setIsModalOpen(false);
  };
  const openModal = () => {
    setIsModalOpen(true);
  }
const navigate = useNavigate();
const [financeOpen, setFinanceOpen] = useState(false);
const [attendanceOpen, setAttendanceOpen] = useState(false);
  return (
    
<div className="d-flex flex-column flex-root">
   {
            isModalOpen && 
            <> <DownloadModal 
            isOpen={isModalOpen} closeModal={closeModal} 
            />
            </>
        }
  <div className="page d-flex flex-row flex-column-fluid">
    <aside className="page-sidebar">

        <div className="h-100 flex-column d-flex justify-content-start">
            
            <div className="aside-logo d-flex align-items-center flex-shrink-0 justify-content-start px-3 position-relative">
            <a href="" className="d-block">
                <div className="d-flex align-items-center flex-no-wrap text-truncate">
           
                <span className="sidebar-icon d-flex align-items-center justify-content-center fs-4 lh-1 text-white rounded-3 bg-gradient-primary fw-bolder"> D </span>
                <span className="sidebar-text">
                
                    <span className="sidebar-text text-truncate fs-4 fw-bold">
                        IRC-DI
                    </span>
                   
                </span>
                </div>
            </a>
            </div>

        <div className="aside-menu my-auto" data-simplebar>
          <nav className="flex-grow-1 h-100" id="page-navbar">

            <ul className="nav flex-column collapse-group collapse d-flex">

              <li className="nav-item sidebar-title text-truncate opacity-50 small">
                <i style={{color:'white'}} className="bi bi-three-dots"></i>
                 {/* Corrected closing tag */}
                {/* <span className="sidebar-text">Main</span> */}
              </li>
              { roleId == 3 &&
                <li className="nav-item">
                  <a href="#" onClick={() => navigate("/")} className="nav-link d-flex align-items-center text-truncate ">
                    <span className="sidebar-icon">
                    
                      <span className="bi bi-house-door"></span>
                    </span>
                    <span className="sidebar-text">Daily Monitoring task</span>
                  </a>
                </li>
              }
          

               <li className="nav-item">
                <a href="#" onClick={() => navigate("/calendar")} className="nav-link d-flex align-items-center text-truncate ">
                  <span className="sidebar-icon">
                  
                    <span className="bi bi-house-door"></span>
                  </span>
                  <span className="sidebar-text">Calendar</span>
                </a>
              </li>








        <li className="nav-item">
    <button
        type="button"
        className="nav-link d-flex align-items-center text-truncate w-100 border-0 bg-transparent"
        onClick={() => setAttendanceOpen(prev => !prev)}
        aria-expanded={attendanceOpen}
    >
        {/* Icon */}
        <span className="sidebar-icon">
            <i className="bi bi-recycle"></i>
        </span>

        {/* Text */}
        <span style={{marginRight: "35px !important"}} className="sidebar-text">
            Web Attendance
        </span>

        {/* Arrow */}
        <i 
            className={`bi bi-chevron-down  ${
                attendanceOpen ? "rotate-arrow" : ""
            }`}
            style={{
                transition: "transform 0.2s ease",
            }}
        ></i>
    </button>

    <ul
        className={`sidebar-dropdown list-unstyled collapse ${
            attendanceOpen ? "show" : ""
        }`}
    >
         <li className="sidebar-item">
                <a href="#" onClick={() => navigate("/homelogin")} className="nav-link d-flex align-items-center text-truncate ">
                  <span className="sidebar-icon">
                  
                
                  </span>
                  <span className="sidebar-text">Web Login</span>
                </a>
          </li>
        <li className="sidebar-item">
                <a href="#" onClick={() => navigate("/attendance/list")} className="nav-link d-flex align-items-center text-truncate ">
                  <span className="sidebar-icon">
                                  
                  </span>
                  <span className="sidebar-text">Attendance List</span>
                </a>
          </li>


          <li className="nav-item">
                <a href="#" onClick={() => navigate("/leavestatus/list")} className="nav-link d-flex align-items-center text-truncate ">
                  <span className="sidebar-icon">
                  
                  </span>
                  <span className="sidebar-text">Leave Applications</span>
                 
                </a>
              </li>
              
         <li className="sidebar-item">
                <a href="#" onClick={() => navigate("/attendance/nobio")} className="nav-link d-flex align-items-center text-truncate ">
                  <span className="sidebar-icon">
                  
                
                  </span>
                  <span className="sidebar-text">Apply NoBio</span>
                </a>
          </li>

          {roleId != 3 &&
          <li className="sidebar-item">
                <a href="#" onClick={() => navigate("/attendance/nobioapproval")} className="nav-link d-flex align-items-center text-truncate ">
                  <span className="sidebar-icon">
                  </span>
                  <span className="sidebar-text">For NoBio Approvals</span>
                   <span className="badge rounded-pill bg-danger ms-2">
                  {countApp.noBioCount}
                </span>
                </a>
          </li>
          }
           
    </ul>
</li> 

            

              
              {
         
        roleId != 3 &&
           <>
                <li className="nav-item">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                navigate("task/document/list");
              }}
              className="nav-link d-flex align-items-center"
            >
              <span className="sidebar-icon">
                <span className="bi bi-card-list"></span>
              </span>

              <span className="text-nowrap">
                Documents For Approval
              </span>

             
                <span className="badge rounded-pill bg-danger">
                  {countApp.approvalCount > 0 ? countApp.approvalCount : countApp.consolidationCount}
                </span>
             
            </a>
          </li>
                </>

       }
{
   <li className="nav-item">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                navigate("task/document/cosolidation/list");
              }}
              className="nav-link d-flex align-items-center"
            >
              <span className="sidebar-icon">
                <span className="bi bi-card-list"></span>
              </span>

              <span className="text-nowrap">
                For Consolidation
              </span>

             
                <span className="badge rounded-pill bg-danger">
                  {countApp.consolidationAssignedCount}
                </span>
             
            </a>
          </li>
  
}
              <li className="nav-item">
                <a href="#" onClick={() => navigate("/task/document/approved/list")} className="nav-link d-flex align-items-center text-truncate ">
                  <span className="sidebar-icon">
                  
                    <span className="bi bi-card-list"></span>
                  </span>
                  <span className="sidebar-text">Approved Documents</span>
                </a>
              </li>
              
            {
                roleId  == 1 &&<>
                 <li className="nav-item">
                <a href="#" onClick={() => navigate("/leaveStatus/forApproval")} className="nav-link d-flex align-items-center text-truncate ">
                  <span className="sidebar-icon">
                  
                    <span className="bi bi-calendar-check"></span>
                  </span>
                  <span className="sidebar-text">Leave For Approval</span>
                  <span className="badge rounded-pill bg-danger">
                  {countApp.leaveApprovalCount}
                </span>
                </a>
              </li>

                <li className="nav-item">
                <a href="#" onClick={() => navigate("/employee/list")} className="nav-link d-flex align-items-center text-truncate ">
                  <span className="sidebar-icon">
                  
                    <span className="bi bi-person-lines-fill"></span>
                  </span>
                  <span className="sidebar-text">Employees</span>
                </a>
              </li>
              </>
                }
  
            

               <li className="nav-item">
                <a href="#"
                  onClick={() => openModal()}
                    className="nav-link d-flex align-items-center text-truncate"
                >
                   <span className="sidebar-icon">
                  <i className="bi bi-download"></i>
                  </span>
                     <span className="sidebar-text"> Download Notification Agent</span>
                  
                </a>
              </li>


              <li className="nav-item">
                <a href="#" onClick={() => navigate("/askai")} className="nav-link d-flex align-items-center text-truncate ">
                  <span className="sidebar-icon">
                  
                    <i className="bi bi-chat-left-dots"></i>
                  </span>
                  <span className="sidebar-text">ASK AI</span>
                </a>
              </li>
   

       
            </ul>
           
          </nav>
        </div>
      </div>
    </aside>
  </div>
</div>

        
     
  )
}

export default Sidebar