
import { useEffect, useState } from 'react'
import './App.css'
import { addtodoAPI, deletetodoAPI, getalltodoAPI, updatetodoAPI } from './Service/allAPI';
import Todoedit from './components/Todoedit';

function App({id}) {
  // const [displaytodo, setDisplaytodo] = useState("")
  // console.log(displaytodo);

const[tododata,settododata]=useState({
  title:""
})

  const [storetodo, setStoretodo] = useState([])

  // const handletodo = () => {
  //   setStoretodo([...storetodo, displaytodo])
  //   console.log(storetodo);

  // }

  const [isTaskAdded, setIsTaskAdded] = useState(false)

  const [isTaskUpdated, setIsTaskUpdated] = useState()
  useEffect(() => {
    getTodos()
  }, [isTaskAdded,isTaskUpdated])

  const getTodos = async () => {
    try {
      const result = await getalltodoAPI()
     setStoretodo(result.data)

    } catch (error) {
      console.log(error)
    }
  }

  const additem = async () => {
    const {title}=tododata
    try {
      const result = await addtodoAPI(tododata)
      console.log(result);
      getTodos()
      settododata({title:""})
      setIsTaskAdded(prev => !prev)

    } catch (error) {
      console.log(error);

    }
  }




  const handledelete = async (id) => {
    try {
      const result = await deletetodoAPI(id)
      console.log(result);
      setIsTaskAdded(result)
      

    } catch (error) {
      console.log(error);

    }
  }

  const handleupdate = async (id) => {
    try {
      const result = await updatetodoAPI(id,tododata)
      console.log(result);
      // getTodos()
      setIsTaskUpdated(result)

    } catch (error) {
      console.log(error);

    }
  }

  // const todo = storetodo

  return (
    <>
      <div className=''>
        <h1 className='text-center bg-warning text-white'>TO DO</h1>
        <div className='p-3 text-center bg-light row justify-content-center'>
          <div className='col-md-6'>
            <img className='img-fluid' style={{ width: "400px" }} src="https://t3.ftcdn.net/jpg/05/13/59/72/360_F_513597277_YYqrogAmgRR9ohwTUnOM784zS9eYUcSk.jpg" alt="" />

          </div>
          <div className='col-md-6 mt-5 pt-5'>
            <label className='bg-secondary text-white p-2 rounded border border-warning m-1' htmlFor="">Add Item To Do </label>
            {/* <input onChange={(e) => settododata(e.target.value)} className='rounded ' type="text" name="" id="" /> */}
            {/* <button onClick={() => handletodo(setDisplaytodo)} className='p-1 rounded bg-warning border-dark'>➕</button> */}
           <Todoedit isEdit={false} 
   setIsTaskAdded={setIsTaskAdded} 
   setIsTaskUpdated={setIsTaskUpdated} 
/> 
          </div>
        </div>
        <div className='bg-light p-5'>
          <h6 className='text-center fs-3'>Do these Today</h6>
          <ul className=''>
            {/* <li className='d-flex justify-content-between align-items-center bg-dark text-white rounded m-3  p-1 '>Go to Library
              <div className=''>
                <button className='bg-warning border-dark rounded' >EDIT</button>
                <button className='bg-warning border-dark ms-3 rounded'>DELETE</button></div></li>
            <li className='d-flex justify-content-between align-items-center bg-dark text-white rounded m-3 p-1'>Return book in library
              <div className=''>
                <button className='bg-warning border-dark rounded' >EDIT</button>
                <button className='bg-warning border-dark ms-3 rounded'>DELETE</button></div>
            </li>
            <li className='d-flex justify-content-between align-items-center bg-dark text-white rounded m-3 p-1'>Buy medicine
              <div className=''>
                <button onClick={()=>handleupdate(tododata.id)} className=' bg-warning border-dark rounded' >EDIT</button>
                <button className=' bg-warning border-dark ms-3 rounded'>DELETE</button></div>
            </li> */}

            {  storetodo.map((item) => (

              
                <li className='d-flex justify-content-between align-items-center bg-dark text-white rounded m-3 p-1 '>{item.title}
                  <div className=''>
                   <Todoedit isEdit={true} id={item?.id}
   setIsTaskAdded={setIsTaskAdded} 
   setIsTaskUpdated={setIsTaskUpdated} 
/> 
                   {/* <button onClick={() => handleupdate(item?.id)} className=' bg-warning border-dark rounded btn-sm' >EDIT</button> */}
                    <button onClick={() => handledelete(item?.id)} className=' bg-warning border-dark ms-3 rounded btn-sm'>DELETE</button></div>
                </li>
              ))}
          </ul>
        </div>
      </div>
    </>
  )
}

export default App


