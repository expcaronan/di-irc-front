import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import MainLoader from '../../../Common/MainLoader';
import { taskDocumentAssignedDepartmentBaseModel } from '../../../../Interfaces/BaseModel/taskDocumentAssignedDepartmentBaseModel';
import { useCreateTaskDocumentStatusMutation, useUpdateTaskDocumentConsolidatorMutation } from '../../../../Api/taskDocumentApi';
import { toast } from 'react-toastify';
import TaskDocumentConsolidatorModel from '../../../../Interfaces/TaskDocumentConsolidatorDto';

interface Props {
  isOpen: boolean;
  closeModal: () => void;
  taskDocumentConsolidator: TaskDocumentConsolidatorModel;
  employeeId: number,
  documentRefNumber:string,
  
}

function TaskDocumentStatusConsolidateModal({ isOpen, closeModal,taskDocumentConsolidator, employeeId,documentRefNumber}: Props) {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [updateTaskDocumentConsolidator] = useUpdateTaskDocumentConsolidatorMutation();
  const [file, setFile] = useState<File | null>(null);
  //console.log(employeeId);
  const [input, setInput] = useState({
    id:taskDocumentConsolidator.id,
    taskDocumentId: taskDocumentConsolidator.taskDocumentId,
    employeeId:taskDocumentConsolidator.employeeId,
    departmentId:taskDocumentConsolidator.departmentId,
    dateConsolidated: new Date().toISOString(),
    consolidatedBy: Number(employeeId),
    statusId: 4,
    remarks:"",
    documentPath:"",
    documentRefNumber:documentRefNumber,

  });
  const handleUserInput = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    let processedValue: any = value;
    setInput((prev) => ({
      ...prev,
      [name]: processedValue
    }));
  };
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] ?? null; setFile(selectedFile);
   
  };
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;
      setLoading(true);
    try {
      
      const formData = new FormData();
      formData.append("id", input.id.toString());
      formData.append("taskDocumentId", input.taskDocumentId.toString());
      formData.append("employeeId", input.employeeId.toString());
      formData.append("departmentId", input.departmentId.toString());
      formData.append("consolidatedBy", input.consolidatedBy.toString());
      formData.append("dateConsolidated", input.dateConsolidated.toString());
      formData.append("documentPath", input.documentPath);
      formData.append("remarks", input.remarks);
      formData.append("documentRefNumber", input.documentRefNumber);
      formData.append("statusId", input.statusId.toString());
      formData.append("file", file != null ? file : new Blob());

       for (const [key, value] of formData.entries()) {
    console.log(
        key,
        value instanceof File
            ? {
                  name: value.name,
                  size: value.size,
                  type: value.type,
              }
            : value
    );
}
    const response = await updateTaskDocumentConsolidator({id:1 ,taskDocumentConsolidatorFileDto: formData,}).unwrap();
      //console.log(response);
    
        if (response.isSuccess == true) {

          const modal = document.getElementById('exampleModalAddEmp');
          if (modal) {
            toast.success('Successfully Created!', {
              position: "top-right",
              autoClose: 5000,
            });
            
        
            closeModal();

            navigate("/task/document/cosolidation/list");
          
          }

        } else if (response.exist == true) {
          toast.error('Data already exist!', {
            position: "top-right",
            autoClose: 5000,
          });
        }
        else {
          toast.error('Something went wrong!', {
            position: "top-right",
            autoClose: 5000,
          });
        }

    } 
      catch (error: any) {
    console.error(
        "API validation errors:",
        JSON.stringify(error?.data, null, 2)
    );

    } finally {
      setLoading(false);
    }

    setLoading(false);
  }


  useEffect(() => {
    if (isOpen) {
      // Manually trigger modal to open
      const modal = document.getElementById('exampleModalAddEmp');
      if (modal) {
        modal.classList.add('show');
        modal.style.display = 'block';
        document.body.classList.add('modal-open');
      }
    } else {
      const modal = document.getElementById('exampleModalAddEmp');
      if (modal) {
        modal.classList.remove('show');
        modal.setAttribute('aria-modal', 'false');
        modal.style.display = 'none';
        document.body.classList.remove('modal-open');

      }
    }
  }, [isOpen]);
  return (
    <div className={`modal fade ${isOpen ? 'show' : ''}`} id="exampleModalAddEmp" tabIndex={-1} role="dialog" aria-labelledby="exampleModalLabel" aria-hidden={!isOpen}>
      <div className="modal-dialog" role="document">
        <div className="modal-content">
          <div className="modal-header">
            {/* <h5 className="modal-title" id="exampleModalLabel">Confirm</h5> */}
            <button type="button" className="close" data-dismiss="modal" aria-label="Close" onClick={closeModal}>
              <span aria-hidden="true">&times;</span>
            </button>
          </div>
          <div className="modal-body">
            <form onSubmit={handleSubmit}>
              <div className='z-1 position-relative needs-validation'>
                <div className="form-group">
                  <label htmlFor="recipient-name" className="col-form-label">Select Status</label>
                  <select
                    required
                    className="form-group form-select"
                    name='statusId'
                    value={input.statusId}
                    onChange={handleUserInput}
                  >
                    <option value="">-=Status=-</option>
                    <option value={3}>In-Progress</option>
                    <option value={4}>For Approval</option>
                  </select>

                  <div className="mb-3">
                    <label htmlFor="birthDay" className="col-form-label">Comments</label>
                    <textarea

                      className="form-control"
                      name="remarks"
                      required
                      value={input.remarks}
                      onChange={handleUserInput}
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="documentFile" className="form-label" > Document File </label>
                    <input type="file" id="documentFile" name="file" className="form-control" onChange={handleFileChange} />
                    {file && (<div className="mt-2"> <small className="text-muted"> Selected file: {file.name} </small> </div>)}
                  </div>

                </div>
                <h4>Are you Sure?
                </h4>
              </div>
              <div className="modal-footer">
                {
                  <><button type="submit" className="btn btn-primary" disabled={loading}>Yes</button>
                    <button className="btn btn-secondary" onClick={closeModal}>No</button>
                  </>
                }{
                  loading && <MainLoader />
                }
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>
  )
}

export default TaskDocumentStatusConsolidateModal