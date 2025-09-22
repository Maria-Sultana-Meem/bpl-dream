import React from 'react';
import vector from'../../assets/Vector.png'

const SelectedCard = ({player,removePlayer}) => {

    const handleRemove=()=>{

        removePlayer(player)
    }
    return (
        <>
              <div className='flex justify-between items-center border border-gray-200 p-4 rounded-2xl mt-3'>
        <div className='flex items-center gap-5'>
         <img className='w-[50px] h-[50px] rounded-2xl' src={player.player_image} alt="" />
         <div>
            <h1 className='text-xl font-bold'>{player.player_name}</h1>
            <p>{player.bating_style}</p>
         </div>
        </div>
        <div onClick={handleRemove}>
            <img src={vector} alt="" />
        </div>
        
      </div>
        
         
        </>
      
    );
};

export default SelectedCard;