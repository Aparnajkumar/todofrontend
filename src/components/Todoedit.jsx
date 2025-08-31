import React, { useEffect } from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { addtodoAPI, deletetodoAPI, getalltodoAPI, getedidtodoAPI, updatetodoAPI } from '../Service/allAPI';

function Todoedit({ isEdit, setIsTaskAdded, id, setIsTaskUpdated }) {

    const [tododata, settododata] = useState({
        title: ""
    })

    const [storetodo, setStoretodo] = useState([])
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => {
        getedittodo()
        setShow(true);
    }

    const additem = async () => {
        const { title } = tododata
        console.log(title);

        try {
            const result = await addtodoAPI(tododata)
            console.log(result);
            //   getTodos()
            settododata({ title: "" })
            setIsTaskAdded(result)
            handleClose()

        } catch (error) {
            console.log(error);

        }
    }




    const handledelete = async (id) => {
        try {
            const result = await deletetodoAPI(id)
            console.log(result);
            // getTodos()


        } catch (error) {
            console.log(error);

        }
    }

    const handleupdate = async (id) => {
        try {
            const result = await updatetodoAPI(id, tododata)
            console.log(result);
            //   getTodos()
            setIsTaskUpdated(result)
            handleClose()
        } catch (error) {
            console.log(error);

        }
    }

    const getTodos = async () => {
        try {
            const result = await getalltodoAPI()
            setStoretodo(result.data)

        } catch (error) {
            console.log(error)
        }
    }
    const getedittodo = async () => {
        try {
            const result = await getedidtodoAPI(id)
            console.log(result);
            settododata(result.data)
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <>
            {isEdit ? <button className="bg-warning rounded" onClick={handleShow}>
                EDIT
            </button> :
                <Button variant="warning" onClick={handleShow}>
                    ➕
                </Button>}

            <Modal
                show={show}
                onHide={handleClose}
                backdrop="static"
                keyboard={false}
            >
                <Modal.Header closeButton>
                    {isEdit ? <Modal.Title>Edit the list </Modal.Title> :
                        <Modal.Title>Add Task todo</Modal.Title>}

                </Modal.Header>
                <Modal.Body>
                    <input value={tododata?.title} onChange={(e) => settododata({ ...tododata, title: e.target.value })} type="text" className='w-75 m-1 border border-secondary' name="" id="" />

                    {isEdit ?
                        <Button onClick={()=>handleupdate(id)} variant="warning">Update</Button> :
                        <Button onClick={additem} variant="warning">Add</Button>
                    }

                </Modal.Body>
            </Modal>
        </>
    );
}



export default Todoedit