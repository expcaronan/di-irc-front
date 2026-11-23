import React, { useEffect, useState } from 'react'
import { MainLoader } from '../../../Common/Index'
import { useNavigate } from 'react-router-dom'
import formatDate from '../../../../Helpers/formatDate';
import LongTextPopover from '../../../../Pages/LongTextPopover';
interface props{
    isOpen: boolean; 
    closeModal: () => void; 
    DateCheck:string
    Remarks:string
    Approver:string
}
function TaskConsolidatedApprovedByModal({isOpen,closeModal,DateCheck,Remarks,Approver}:props) {
    const [loading, setLoading] =useState(false);
    const navigate = useNavigate();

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
              
                <div className='z-1 position-relative needs-validation'>
                <div className="form-group">
              
                  <div className="mb-1">
                  <label htmlFor="DateCheck" className="col-form-label">Date Check : 
                    <span className='fw-bold ms-1'>{formatDate(DateCheck)}</span>
                  </label>
                  </div>
                  <div className="mb-3">
                  <label htmlFor="Approver" className="col-form-label">Verified By : 
                    <span className='fw-bold ms-1'>{Approver}</span>
                  </label>
                  </div>
                  <div className="mb-3">
                  <h5>Remarks</h5>
                  <div>
                     <LongTextPopover
                            text={Remarks}
                             maxWidth="450px"
                      />
                  
                  </div>
                  </div>
                </div>
                
                </div>
                 <div className="modal-footer">
                 {
                 <>
                    <button className="btn btn-primary" onClick={closeModal}>Close</button>
                   </>
              }{
                loading && <MainLoader/>
              }
            </div>
             
            </div>
           
          </div>
        </div>
      </div>
  )
}

export default TaskConsolidatedApprovedByModal