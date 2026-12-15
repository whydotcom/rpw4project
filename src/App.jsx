import { useState } from 'react'
import TaskList from './TaskList.jsx'
import SubmitForm from './SubmitForm.jsx'

function App() {
  const [task, setTask] = useState([{title: "fart", category: "Social", completion: false, id: 0}])
  const [id, setId] = useState(0)

  return (
    <>
        <TaskList task={task} />
        <SubmitForm />
    </>
  )
}

export default App
