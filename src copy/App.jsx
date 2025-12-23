import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import MyBrief from './components/MyBrief'
import UsedTools from './components/UsedTools'
import ProjectBrief from './components/ProjectBrief'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='relative w-full h-screen bg-[#001410] overflow-y-auto overflow-x-hidden'>
        <Navbar />
        <div className='flex'>
          <MyBrief/>
        </div>
        <div id= 'target-section' className='flex '>
          <UsedTools/>
        </div>
        <div className='flex'>
          <ProjectBrief />
        </div>        
        {/* <div className='p-8 w-full h-80 flex border border-white rounded-3xl   bg-yellow-200'> Test</div> */}
      </div>
    </>
  )
}

export default App
