import { useState } from 'react'
import Header from './components/Header.jsx'
import HabitForm from './components/HabitForm.jsx'
import HabitList from './components/HabitList.jsx'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  return (
    <>
      <div>
        <p>Work In Progress</p>
        <Header></Header>
        <HabitForm></HabitForm>
        <HabitList></HabitList>
      </div>
    </>
  )
}

export default App