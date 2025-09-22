
import { Suspense, useState } from 'react'
import './App.css'
import { ToastContainer } from 'react-toastify';
import AvailablePlayers from './components/AvailablePlayers/AvailablePlayers'
import Navbar from './components/Navbar'
import SelectedPlayers from './components/SelectedPlayers/SelectedPlayers'

const fetchPlayers=async()=>{
  const res =await fetch('/players.json')
  return res.json()

}
const playersPromise = fetchPlayers()

function App() {
  const [toggle,setToggle]=useState(true)
  const [availableBalance,setAvailableBalace]=useState(1000000)
  const [purchasedPlayers,setPurchasedPlayers]=useState([])
  const removePlayer=(p)=>{
  const filterdData=purchasedPlayers.filter(play=>play.player_name!==p.player_name)
  setPurchasedPlayers(filterdData)
  setAvailableBalace(availableBalance+parseInt(p.price.split("USD").join("").split(",").join("")))

  }
 

  return (
    <>
    <Navbar availableBalance={availableBalance}></Navbar> 
    <div className='max-w-6xl mx-auto p-4 flex justify-between items-center'>
  <h1 className='text-xl font-bold'>{
    toggle===true?"Available Balance":`Selected Players (${purchasedPlayers.length}/6)`
}</h1>
  <div className='font-bold'>
    <button onClick={()=>setToggle(true)} className={`py-3 px-4 border border-gray-300 rounded-l-2xl border-r-0 ${toggle===true?"bg-[#E7FE29]":""}`}>Availabe</button>
  <button onClick={()=>setToggle(false)} className={`py-3 px-4 border border-gray-300 rounded-r-2xl border-l-0 ${toggle===false?"bg-[#E7FE29]":""}`}>Selected <span>({purchasedPlayers.length})</span></button>
  </div>

    </div>
  
  {
    toggle===true?<Suspense fallback={<span class="loading loading-spinner loading-xl flex mx-auto"></span>}>
      <AvailablePlayers purchasedPlayers={purchasedPlayers} setPurchasedPlayers={setPurchasedPlayers} availableBalance={availableBalance}
       setAvailableBalace={setAvailableBalace} playersPromise={playersPromise}></AvailablePlayers>
  </Suspense>:<SelectedPlayers setToggle={setToggle} removePlayer={removePlayer} purchasedPlayers={purchasedPlayers}></SelectedPlayers>
  }
  
   
<ToastContainer></ToastContainer>

    

    </>
  )
}

export default App
