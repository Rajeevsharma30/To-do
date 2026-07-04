import { useState , useEffect } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';
import { FaRegEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

function App() {
  const [todo, settodo] = useState("")
  const [todos, settodos] = useState([])
  const [showFinshed, setShowFinshed] = useState(true)


  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if(todoString){
      let todos = JSON.parse(localStorage.getItem("todos"))
    settodos(todos)
    }
  }, [])
  

  const savetoLS = (params) => {
    localStorage.setItem("todos",JSON.stringify(todos))
  }
  
  const togglefinsihed = (e) => {
    setShowFinshed(!showFinshed)
  }
  


  const handleedit = (e, id) => {
    let t = todos.filter(i=>i.id === id)
    settodo(t[0].todo)
    let newtodos = todos.filter(item=>{
      return item.id != id
    });
    settodos(newtodos)
    savetoLS()
  }
  const handeldelete = (e, id) => { 
    let newtodos = todos.filter(item=>{
      return item.id != id
    });
    settodos(newtodos)
    savetoLS()
  } 

  const handleadd = () => {

    settodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    settodo("")
    savetoLS()
  }

  const handlechange = (e) => {
    settodo(e.target.value)
  }
  const handlecheckbox = (e) => {
    let id = e.target.name
    let index = todos.findIndex((item) => {
      return item.id === id
    })
    let newtodos = [...todos];
    newtodos[index].isCompleted = !newtodos[index].isCompleted
    settodos(newtodos)
    savetoLS()
  }


  return (
    <>
      <Navbar />
      <div className="mx-3 md:container md:mx-auto my-5 rounded-xl p-5 bg-violet-200 md:w-1/2 min-h-screen">
      <h1 className='font-bold text-center text-2xl '>iTask Manage Your ToDo's</h1>
        <div className="addtodo my-5 flex flex-col gap-4">
          <h2 className='text-xl font-bold'>Add a todo </h2>
          <div className="flex">
            <input onChange={handlechange} value={todo} type="text" className='w-full rounded-lg p-1 border' />
          <button onClick={handleadd} disabled={todo.length<=3} className='bg-violet-800 mx-2 rounded-full hover:bg-violet-950 disabled:bg-violet-400 p-3 py-1 text-sm font-bold text-white  cursor-pointer '>Save</button>
          </div>
          
        </div>
        <input className='my-3' onChange={togglefinsihed} type="checkbox" checked={showFinshed} /> Show Finished
        <hr />
        <h2 className='text-xl font-bold '>Your Todos</h2>

        <div className="todos">
          {todos.length === 0 && <div className='m-5'>No todos to display </div> }
          {todos.map((item) => {
            return (showFinshed || !item.isCompleted) && (<div key={item.id} className="todo flex  justify-between my-3">
              <div className='flex gap-5'>
              <input name={item.id} onChange={handlecheckbox} type="checkbox" checked={item.isCompleted} id="" />
              <div className={item.isCompleted ? "line-through":""}>{item.todo}</div>
              </div>
              <div className="buttons flex h-full">
                <button onClick={(e)=>{handleedit(e, item.id)}} className='bg-violet-800 hover:bg-violet-950 p-3 py-1 text-sm font-bold text-white rounded-md mx-1'><FaRegEdit /></button>
                <button onClick={(e)=>{handeldelete(e,item.id)}} className='bg-violet-800 hover:bg-violet-950 p-3 py-1 text-sm font-bold text-white rounded-md mx-1'><MdDelete /></button>
              </div>
            </div>)
          })}
        </div>
      </div>
    </>
  )
}

export default App
