// import React from 'react'
// const tasks = [{
//     id: 1,
//     text: 'offer prayer',
//     day: 'friday at 4:10pm',
//     remainder: true,
// },
// {
//     id: 2,
//     text: 'bike wash',
//     day: 'saturday at 4:10pm',
//     remainder: true,
// },
// {
//     id: 3,
//     text: 'do assignment',
//     day: 'saturday at 4:10pm',
//     remainder: true,
// }
// ]
import Task from "./Task"

const Tasks = ({ task, onDelete, onToggle }) => {
    // const [tasks, setTasks] = useState([{
    //     id: 1,
    //     text: 'offer prayer',
    //     day: 'friday at 4:10pm',
    //     remainder: true,
    // },
    //     {
    //         id: 2,
    //         text: 'bike wash',
    //         day: 'saturday at 4:10pm',
    //         remainder: true,
    //     },
    //     {
    //         id: 3,
    //         text: 'do assignment',
    //         day: 'saturday at 4:10pm',
    //         remainder: true,
    //     }])
    return (
        <div>
            {task.map((task) => (<Task key={task.id} task={task} onDelete={onDelete} onToggle={onToggle} />))}
            {/* // <Task/> */}
        </div>



    )
}

export default Tasks
