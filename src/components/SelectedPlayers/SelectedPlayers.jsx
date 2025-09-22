import React from 'react';
import SelectedCard from '../SelectedCard/SelectedCard';

const SelectedPlayers = ({purchasedPlayers,removePlayer,setToggle}) => {
    return (
        <div className='max-w-6xl mx-auto'>
            
      {
        purchasedPlayers.map(player=><SelectedCard removePlayer={removePlayer} player={player}></SelectedCard>)
      }

          <button onClick={()=>setToggle(true)} className='btn bg-amber-300 mt-5'>Add more players</button>
        </div>
    );
};

export default SelectedPlayers;