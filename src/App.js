import { use, useState } from 'react'
import Header from './components/Header'
import Tasks from './components/Tasks'


function App() {
  const [tasks, setTasks] = useState([{
    id: 1,
    text: 'offer prayer',
    day: 'friday at 1:10pm',
    reminder: true,
  },
  {
    id: 2,
    text: 'bike wash',
    day: 'saturday at 4:10pm',
    reminder: true,
  },
  {
    id: 3,
    text: 'do assignment',
    day: 'sunday at 4:10pm',
    reminder: true,
  }])
  //delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }
  //toggle remainder
  const toggleReminder = (id) => {
    setTasks(tasks.map((task) => task.id === id ? { ...task, reminder: !task.reminder } : task))

  }


  return (
    <div className='container'>
      <Header title='Task Tracker' />
      {tasks.length > 0 ? (<Tasks task={tasks} onDelete={deleteTask} onToggle={toggleReminder} />) : ("nothing to show")}

    </div>
  );
}

export default App;
