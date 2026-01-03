import { useState } from 'react'
import Header from './components/Header.jsx'
import HabitForm from './components/HabitForm.jsx'
import HabitList from './components/HabitList.jsx'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
    const [habits, setHabits] = useState([
    { id: 1, habitN: "Walk 15 minutes", isDone: false },
    { id: 2, habitN: "Read 3 Articles", isDone: false },
    { id: 3, habitN: "Practice Duolingo", isDone: true }
  ]);


  return (
    <>
      <div>
        <p>Work In Progress</p>
        <Header></Header>
        <HabitForm></HabitForm>
        <HabitList habits={habits}></HabitList>
      </div>
    </>
  )
}

export default App