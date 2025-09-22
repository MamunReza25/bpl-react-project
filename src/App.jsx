
import { Suspense, useState } from 'react'
import './App.css'
import AvaiablePlayers from './components/AvailablePlayes/AvaiablePlayers'
import NavBar from './components/navbar/NavBar'
import SelectedPlayers from './components/SelectedPlayers/SelectedPlayers'


const availablePlayersdata=async ()=>{
     const res = await fetch('/Playersdata.json')
     return res.json()
}

function App() {
  const playersPromise=availablePlayersdata()
    const [toggle, setToggle] =useState(true)
  return (
    <>
     <NavBar></NavBar>
       
       <div className='max-w-[1200px] mx-auto flex justify-between items-center py-5'>
        <span className='text-[28px] font-bold'>Available Players</span>
        <div>
          <button onClick={()=> setToggle(true)} className={`btn rounded-l-xl border-r-0 font-bold ${toggle===true? "bg-[#E3FA29] " : ""}`}>Available</button>
          <button onClick={()=> setToggle(false)} className={`btn rounded-r-xl border-l-0 ${toggle===false?"bg-[#E3FA29]" : ""}`}>Selected <span>(0)</span></button>
        </div>

       </div>
          {
            toggle === true ?  <Suspense fallback={<span className="loading loading-bars loading-xl"> </span>}>
              <AvaiablePlayers playersPromise={playersPromise}></AvaiablePlayers>
            </Suspense> : <SelectedPlayers></SelectedPlayers>
          }
    
     



     
      
    </>
  )
}

export default App
