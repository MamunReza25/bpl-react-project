import React from 'react';
 import Logoimg from '../../assets/logo.png'
 import DolarImg from '../../assets/dollar1.png'
const NavBar = () => {
    return (
        <div className="navbar max-w-[1200px] mx-auto">
          <div className="flex-1">
           <img className='w-[50px] h-[50px]' src={Logoimg} alt={"LogoImg"}/>
          </div>
           <div className="flex items-center gap-2 text-2xl font-semibold text-[#131313] border border-gray-300 rounded-md p-2 ">
           
             <span>60000000</span>
            <span>Coin</span>
            <img src={DolarImg} alt="" />
           
          </div>
          </div>
    );
};

export default NavBar;