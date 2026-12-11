import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify';
import { useGetDetailsDropdownListQuery, useUpdateCalendarEventMutation } from '../../../../Api/calendarEventApi';
import calendarEmployeeModel from '../../../../Interfaces/CalendarModel/calendarEmployeeModel';
import departmentModel from '../../../../Interfaces/BaseModel/departmentModel';
import calendarDepartmentModel from '../../../../Interfaces/CalendarModel/calendarDepartmentModel';
import calendarDeptEmpModel from '../../../../Interfaces/CalendarModel/calendarDeptEmpModel';
import AddEventForm from './AddEventForm';
import MainLoader from '../../../Common/MainLoader';
import { calendarEventModel } from '../../../../Interfaces/calendarEventModel';
import formatDate from '../../../../Helpers/formatDate';
import calendarEventModelWithDeptANdEmp from '../../../../Interfaces/CalendarModel/calendarEventModelWithDeptANdEmp';
import { useNavigate } from 'react-router-dom';
import CalendarDeleteModal from './CalendarDeleteModal';

interface Props {
    isOpen: boolean; 
    closeModal: () => void; 
    calendarDeptData:calendarEventModelWithDeptANdEmp | undefined
  }

function EditEvent({ isOpen, closeModal,calendarDeptData}: Props) {
  const {data, isLoading} = useGetDetailsDropdownListQuery(null);
  const navigate = useNavigate();
  const [calendarDeptEmpData, setCalendarDeptEmpData] = useState<calendarDeptEmpModel>();
 const [updateData] = useUpdateCalendarEventMutation();
 const [isModalOpen, setIsModalOpen] = useState(true);
  useEffect(() =>{
            setLoading(true);
            if(data && !isLoading){
              setCalendarDeptEmpData(data.result);
            }
            setLoading(false);
          },[data])
  
  const[loading, setLoading] = useState(false);
       useEffect(() => {
          if (isOpen) {
            // Manually trigger modal to open
            const modal = document.getElementById('exampleModalAddEmp');
            if (modal) {
              modal.classList.add('show');
              modal.style.display = 'block';
              document.body.classList.add('modal-open');
            }
          }else{
              const modal = document.getElementById('exampleModalAddEmp');
              if (modal) {
                modal.classList.remove('show');
                modal.setAttribute('aria-modal', 'false');
                modal.style.display = 'none';
                document.body.classList.remove('modal-open');
               
              }
            }
        }, [isOpen]);
        const [isStatusModalOpen, setIsStatusModalOpen] =useState(false);
        //const [calendarDeptData, setCalendarDeptData] = useState<calendarDeptEmpModel>();
        const handleStatusSuccess = () => {
          setIsModalOpen(false);
          closeModal();                   // Close parent modal
        };
      
        const [input, setInput] = useState({
                   id:calendarDeptData?.id,
                   title:calendarDeptData?.title,
                   color:calendarDeptData?.color,
                   dateStart:formatDate(calendarDeptData?.dateStart ?? ""),
                   dateEnd:formatDate(calendarDeptData?.dateEnd ?? ""),
                   timeStart:calendarDeptData?.timeStart,
                   timeEnd:calendarDeptData?.timeEnd,
                   departmentIds:calendarDeptData?.departmentIds ,
                   employeedIds:calendarDeptData?.employeeIds,
                   createdByEmployeeId:calendarDeptData?.createdByEmployeeId
        });


 const handleUserInput = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
           const { name, value } = e.target;
           let processedValue: any = value;
           setInput((prev) => ({
             ...prev,
             [name]: processedValue
           }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) =>{
              e.preventDefault();
                if (loading) return; // Prevent multiple clicks
             // if(input.invoiceNUmber == "") return;
              setLoading(true);
              try {
                //console.log(input);
               const response =  await updateData(input).unwrap(); 
             
               if(response?.isSuccess == true){
                   
                      const modal = document.getElementById('exampleModalAddEmp');
                      if (modal) {
                          toast.success('Successfully Created!', {
                              position: "top-right", 
                              autoClose: 5000, 
                            });
              
                         closeModal();
                          navigate("/calendar");
                      }        
                      
                      }else if(response?.exist == true){
                        toast.error('Data already exist!', {
                          position: "top-right", 
                          autoClose: 5000, 
                        });
                      }
                      else{
                        toast.error('Something went wrong!', {
                            position: "top-right", 
                            autoClose: 5000, 
                        });
                      }
                
                
              } catch (error) {
                console.error('Error:', error);
               
              } finally {
                setLoading(false);
              }
          }

  return (
   <div className={`modal fade ${isOpen ? 'show' : ''}`} id="exampleModalAddEmp" tabIndex={-1} role="dialog" aria-labelledby="exampleModalLabel" aria-hidden={!isOpen}>
        <div className="modal-dialog" role="document">
      
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="exampleModalLabel">Edit Event</h5>
              <button type="button" className="close" data-dismiss="modal" aria-label="Close" onClick={closeModal}>
                <span aria-hidden="true">&times;</span>
              </button>
            </div>
               <div className="modal-body">
                      <form onSubmit={handleSubmit}>
                                  <div className="form-group">
                                     
                                    <label htmlFor="title" className="col-form-label">Title</label>
                                    <input type="text" className="form-control" 
                                    required
                                    name='title'
                                    value={input.title}
                                    onChange={handleUserInput}
                                    />
                                  <label htmlFor="recipient-name" className="col-form-label">Select Color</label>
                                    <select
                                      required
                                      className="form-group form-select"
                                      name='color'
                                      value={input.color}
                                      onChange={handleUserInput}
                                    >
                                      <option value={"purple"}>purple</option>
                                      <option value={"gray"}>gray</option>
                                      <option value={"orange"}>orange</option>
                                      <option value={"blue"}>blue</option>
                                      <option value={"pink"}>pink</option>
                                      <option value={"green"}>green</option>
                                    </select>
                                      <label htmlFor="recipient-name" className="col-form-label">Date Start</label>
                                        </div>
                                        <div className='col-md-8'>
                                          <input type="date" className="form-control datepicker"
                                            name='dateStart'
                                            required
                                            value={input.dateStart}
                                            onChange={handleUserInput}
                                      />
                                      <label htmlFor="recipient-name" className="col-form-label">Date End</label>
                                        </div>
                                        <div className='col-md-8'>
                                          <input type="date" className="form-control datepicker"
                                            name='dateEnd'
                                            required
                                            value={input.dateEnd}
                                            onChange={handleUserInput}
                                      />
                                      <label htmlFor="recipient-name" className="col-form-label">Time Start</label>
                                        </div>
                                        <div className='col-md-8'>
                                          <input type="time" className="form-control datepicker"
                                            name='timeStart'
                                            required
                                            value={input?.timeStart ?? ""}
                                            onChange={handleUserInput}
                                      />
                                       <label htmlFor="recipient-name" className="col-form-label">Time End</label>
                                        </div>
                                        <div className='col-md-8'>
                                          <input type="time" className="form-control datepicker"
                                            name='timeEnd'
                                            required
                                            value={input.timeEnd ?? ""}
                                            onChange={handleUserInput}
                                          />
                                        </div>
                  
                                        <div className="mb-3">
                                          
                                          <label
                                            htmlFor="departmenIds"
                                            className="col-form-label"
                                          >
                                            Select Sections
                                          </label>
                                        
                                          {/* Dropdown */}
                                          <select
                                            id="departmentIds"
                                            className="form-select"
                                            value=""
                                            onChange={(e) => {
                                              const selectedId = Number(e.target.value);
                                              if (!selectedId) return;
                                        
                                              setInput((prev) => ({
                                                ...prev,
                                                departmentIds: [
                                                  ...prev.departmentIds ?? [],
                                                  selectedId
                                                ]
                                              }));
                                            }}
                                          >
                                            <option value="">Select Sections...</option>
                                            {calendarDeptEmpData?.calendarDepartments
                                              ?.filter(
                                                (dept: calendarDepartmentModel) =>
                                                  !input?.departmentIds?.includes(dept.departmentId)
                                              )
                                              .map((dept: calendarDepartmentModel) => (
                                                <option
                                                  key={dept.departmentId}
                                                  value={dept.departmentId}
                                                >
                                                  {dept.departmentName}
                                                </option>
                                              ))}
                                          </select>
                                        
                                          {/* Selected departments */}
                                          <div className="mt-2 d-flex flex-wrap gap-2">
                                            {input.departmentIds?.map((id) => {
                                              const dpt = calendarDeptEmpData?.calendarDepartments?.find(
                                                (dpt: calendarDepartmentModel) => dpt.departmentId === id
                                              );
                                        
                                              if (!dpt) return null;
                                        
                                              return (
                                                <div
                                                  key={dpt.departmentId}
                                                  className="border rounded px-2 py-1 d-flex align-items-center bg-light"
                                                >
                                                  <button
                                                    type="button"
                                                    className="btn btn-sm p-0 me-2 text-danger"
                                                    onClick={() => {
                                                      setInput((prev) => ({
                                                        ...prev,
                                                        departmentIds:
                                                          prev?.departmentIds?.filter(
                                                            (dptId) => dptId !== id
                                                          )
                                                      }));
                                                    }}
                                                  >
                                                    ×
                                                  </button>
                                                  <span>
                                                    {dpt.departmentName}
                                                  </span>
                                                </div>
                                              );
                                            })}
                                          </div>
                                        </div>
                  
                  
                                        <div className="mb-3">
                                          <label
                                            htmlFor="employeedIds"
                                            className="col-form-label"
                                          >
                                            Select Employees
                                          </label>
                                        
                                          {/* Dropdown */}
                                          <select
                                            id="employeedIds"
                                            className="form-select"
                                            value=""
                                            onChange={(e) => {
                                              const selectedId = Number(e.target.value);
                                              if (!selectedId) return;
                                        
                                              setInput((prev) => ({
                                                ...prev,
                                                employeedIds: [
                                                  ...prev?.employeedIds ?? [],
                                                  selectedId
                                                ]
                                              }));
                                            }}
                                          >
                                            <option value="">Select Employee...</option>
                                            {calendarDeptEmpData?.calendarEmployees
                                              ?.filter(
                                                (dept: calendarEmployeeModel) =>
                                                  !input?.employeedIds?.includes(dept.employeeId)
                                              )
                                              .map((dept: calendarEmployeeModel) => (
                                                <option
                                                  key={dept.employeeId}
                                                  value={dept.employeeId}
                                                >
                                                  {dept.fullName}
                                                </option>
                                              ))}
                                          </select>
                                        
                                          {/* Selected departments */}
                                           <div className="mt-2 d-flex flex-wrap gap-2">
                                            {input?.employeedIds?.map((id) => {
                                              const dpt = calendarDeptEmpData?.calendarEmployees?.find(
                                                (dpt: calendarEmployeeModel) => dpt.employeeId === id
                                              );
                                        
                                              if (!dpt) return null;
                                        
                                              return (
                                                <div
                                                  key={dpt.employeeId}
                                                  className="border rounded px-2 py-1 d-flex align-items-center bg-light"
                                                >
                                               
                                                  <button
                                                    type="button"
                                                    className="btn btn-sm p-0 me-2 text-danger"
                                                    onClick={() => {
                                                      setInput((prev) => ({
                                                        ...prev,
                                                        employeedIds:
                                                          prev?.employeedIds?.filter(
                                                            (dptId) => dptId !== id
                                                          )
                                                      }));
                                                    }}
                                                  >
                                                    ×
                                                  </button>
                                                
                                                  <span>
                                                    {dpt.fullName}
                                                  </span>
                                                </div>
                                              );
                                            })}
                                          </div> 
                                        </div>
                                 
                              
                                  <div className="modal-footer d-flex justify-content-between">
                                    {/* Delete button - Left side */}
                                  

                                    {/* Save button - Right side */}
                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                        disabled={loading}
                                    >
                                        Save
                                    </button>
                                </div>
                                </form>
                             
                                 

               </div>
           
          </div>
        </div>
       
      </div>
  )
}

export default EditEvent