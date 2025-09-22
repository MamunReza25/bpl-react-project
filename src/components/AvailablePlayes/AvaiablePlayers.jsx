
import React, { use } from 'react';
import UserImgIcon from '../../assets/user1.png'
import flag from '../../assets/flag.png'
const AvaiablePlayers = ({playersPromise}) => {
    const playersData=use(playersPromise)
    console.log(playersData)
    return (
        <div className='max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 bg-gray-100'>

            {
                playersData.map(player =>  
    <div  key={player.id} className="card bg-base-100 w-96 shadow-sm p-5">
      
       
      
    <figure>
     <img className='rounded-2xl bg-blue-300 h-[300px] w-full'
      src={player.img}
      alt={player.name} />
     </figure>
     
    

       <div className='flex  items-center gap-4 pt-4'>
         <img src={UserImgIcon} alt={"UserImgIcon"} />
         <h2 className="text-2xl font-bold">{player.name}</h2>
       </div>

          <div className='flex justify-between items-center border-b-1 border-gray-400 pb-2'>
            <div className='flex items-center text-gray-400 text-[16px] font-semibold gap-2'>
                <img className='w-[20px] h-[20px]' src={flag} alt={" flag"} />
                <span>Bangladesh</span>
            </div>
            <button className='btn'>{player.role}</button>
          </div>

          <div className='flex justify-between items-center pt-2'>
            <span className='font-bold text-[16px]'>Rating</span>
            <span className='font-bold text-[16px]'>{player.rating}</span>
          </div>

          <div className='flex justify-between items-center py-2'>
            <span className='font-bold text-[16px]'>Hand:{player.hand}</span>
            <span></span>
          </div>

      <div className="flex justify-between items-center ">
        <span className='font-bold text-[16px]'>Price:{player.price} Tk</span>
      <button className="btn">Choose Player</button>
      </div>

       </div> )
            }

   
          
                  
        </div>
    );
};

export default AvaiablePlayers;