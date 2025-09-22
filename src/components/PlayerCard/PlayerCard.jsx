import React, { useState } from 'react';
import user from '../../assets/user.png'
import group from '../../assets/Group.png'
import { toast } from 'react-toastify';
const PlayerCard = ({player,setAvailableBalace,availableBalance,setPurchasedPlayers,purchasedPlayers}) => {
  const [isSelected,setIsSelected]=useState(false)

 const handleSelected=(playerData)=>{
     const playerPrice=parseInt(playerData.price.split("USD").join("").split(",").join(""))
     if (availableBalance<playerPrice) {
        toast("Not enough coins")
        return
     }
     if (purchasedPlayers.length===6) {
        toast("6 players already selected")
        return
     }
    setIsSelected(true)
        setAvailableBalace(availableBalance-playerPrice)
        setPurchasedPlayers([...purchasedPlayers,playerData])

 }

    return (
        <div class="card bg-base-100  shadow-sm p-4">
  <figure>
    <img className='h-[200px] w-full rounded-lg '
      src={player.player_image}
      alt="Image loaded" />
  </figure>
  <div class="space-y-3 mt-4">
    <div className='flex gap-2'>
        <img src={user} alt="" />
        <h1>{player.player_name}</h1>
    </div>
    <div className='flex justify-between items-center border-b-1 border-gray-200 pb-2'>
        <div className='flex gap-2 mt-2 items-center'>
            <img className='w-[20px] h-[20px]' src={group} alt="" />
            <span>{player.player_country}</span>
        </div>
        <button className='btn'>All Rounder</button>
    </div>
     <div className='flex justify-between font-bold'>
        <span>Rating</span>
        <span>{player.rating}</span>
     </div>
     <div className='flex justify-between'>
        <span className='font-bold'>{player.bating_style}</span>
        <span className='text-gray-600'>{player.balling_style}</span>
     </div>
    <div class="card-actions flex items-center justify-between">
        <p className='font-bold'>Price:{player.price}</p>
      <button disabled={isSelected} onClick={()=>{
        handleSelected(player)
      }} class="btn">{isSelected===true?"Selected":"Choose Player"}</button>
    </div>
  </div>
</div>
    );
    
};

export default PlayerCard;