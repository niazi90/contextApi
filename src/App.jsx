
import { useState } from 'react'
import './App.css'
import College from './components/College'
import { Subjectcontext } from './Contextdata'

function App() {
  const [subject,setsubject]=useState('')


  return (
    <>
      <div style={{backgroundColor:'gray',padding:'10px'}}>
      <Subjectcontext.Provider value={subject}>
        <select value={subject} onChange={(event)=>{setsubject(event.target.value)}} name="" id="">
          <option value="">Select Subject</option>
          <option value="urdu">urdu</option>
          <option value="Computer">Computer</option>
          <option value="Math">Math</option>
          <option value="physics">physics</option>
        </select>
 <h1>Context Api</h1>
 <button onClick={()=>{setsubject('')}}>clean </button>
      <College />
      </Subjectcontext.Provider>
     
      </div>
     
    </>
  )
}

export default App
