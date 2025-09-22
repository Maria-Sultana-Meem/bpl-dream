import React, { use } from 'react'

import PlayerCard from '../PlayerCard/PlayerCard'

const AvailablePlayers = ({playersPromise,setAvailableBalace,availableBalance,setPurchasedPlayers,purchasedPlayers}) => {

    const playersData=use(playersPromise)
  return (
    <div className='max-w-6xl mx-auto mt-10 grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-10'>

  {
    playersData.map(player=><PlayerCard purchasedPlayers={purchasedPlayers} setPurchasedPlayers={setPurchasedPlayers}  availableBalance={availableBalance} setAvailableBalace={setAvailableBalace} player={player}></PlayerCard>)
  }

        
        </div>
  )
}

export default AvailablePlayers