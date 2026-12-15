import { useState } from 'react'
import TaskItem from './TaskItem.jsx'

function TaskList( {task} ){
    const [category, setCategory] = useState('');
    const [completion, setCompletion] = useState(false);

    const result = task.filter(item => (category==='' || category===item.category) && task.length>0)

    console.log(result)
    
    return (
        <>
            <p>Category</p>
            <select name="category" value={category} onChange={event => setCategory(event.target.value)}>
                <option id='0'></option>
                <option id='1'>Social</option>
                <option id='2'>Education</option>
                <option id='3'>Chores</option>
            </select>
            
            <p>Completion</p>
            <select name="completion" value={completion} onChange={event => setCompletion(event.target.value)}>
                <option id='0'>False</option>
                <option id='1'>True</option>
            </select>

            {result.map(item => {
                return (

                    <TaskItem                 
                    key={item.id}
                    title={item.title}
                    category={item.category} 
                    //completion callback prop goes here
                    //removing callback prop goes here/
                    />
                    
                )
            })}

        </>
    )
}

export default TaskList