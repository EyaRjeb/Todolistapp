import React, { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { editTask } from '../Redux/todoSlice/TodoSlice';
import { useDispatch } from 'react-redux';

function EditTask({ id }) {
  const [show, setShow] = useState(false);
  const dispatch = useDispatch();

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [edited, setEdited] = useState({
    title: "",
    description: "",
  });

  return (
    <div>
      <Button 
        variant="primary" 
        onClick={handleShow}  
        style={{ backgroundColor: '#b88678', borderColor: '#b88678' }}
      >
        Edit Task
      </Button>

      <Modal show={show} onHide={handleClose} animation={false}>
        <Modal.Header closeButton />
        <Modal.Body className='Inpuuts'>
          <input 
            type='text'  
            placeholder='Enter task title' 
            onChange={(e) => setEdited({ ...edited, title: e.target.value })}
          />

          <input 
            type='text' 
            placeholder='Enter task description' 
            onChange={(e) => setEdited({ ...edited, description: e.target.value })}
          />
        </Modal.Body>
        <Modal.Footer>
          <Button 
            variant="secondary" 
            onClick={handleClose}  
            style={{ backgroundColor: '#ff5d71', borderColor: '#ff5d71' }}
          >
            Close
          </Button>
          <Button 
            variant="primary" 
            onClick={() => {
              dispatch(editTask({ id, ...edited }));
              handleClose();
            }}
            style={{ backgroundColor: '#2ccf94', borderColor: '#2ccf94' }}
          >
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default EditTask;
