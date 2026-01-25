import React, { useContext } from 'react'
import { NavLink } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { SidebarContext } from '../context/SidebarContext';
import { FaHome, FaShoppingCart } from "react-icons/fa";
import { MdDashboard, MdReceiptLong, MdAutoGraph } from "react-icons/md";
import { CgProfile } from "react-icons/cg";

const BASE = "/app"

const sidebarData = [
  {id:1, name:"Dashboard", path:`${BASE}/dashboard`, icon:<MdDashboard />},
  {id:2, name:"Orders",  path:`${BASE}/orders`, icon:<FaShoppingCart/>},
  {id:3, name:"Invoices",  path:`${BASE}/invoices`, icon:<MdReceiptLong/>},
  {id:4, name:"Ask AI",  path:`${BASE}/askAi`, icon:<MdAutoGraph/>}
];

const Sidebar = () => {

  const navigate = useNavigate();

  const {setData} = useContext(SidebarContext)

  return (
    <div className="w-full bg-[#163300] pl-8 py-8 h-screen flex flex-col justify-between text-white text-lg">
      <div>
        <NavLink to="/">
          <h1 className="text-2xl font-bold italic mb-10">Financier</h1>
        </NavLink>
        <div className="flex flex-col gap-2 text-[#EDEFEB]">
          {
            sidebarData.map((item) => (
              <NavLink
              to={item.path}
              key={item.id}
              onClick={() => setData(item.name)}
              className={({isActive}) => `w-full flex items-center gap-2 text-start text-base rounded-l-lg text-[#163300] p-2
              ${isActive ? 'bg-white font-bold' : 'text-white'}`}
              >{item.icon}{item.name}</NavLink>
            ))
          }
        </div>
      </div>
      <div>
        <div className="text-base flex  items-center gap-1 mb-2"><CgProfile/>Profile</div>
        <button aria-label="Logout"
        onClick={() => {toast.success("Logged Out"); 
                        navigate("/"); 
                        document.cookie = "token=; Max-Age=0; path=/"}}
        className="border py-1 px-3 rounded-sm text-sm">Logout</button>
      </div>
    </div>
  )
}

export default Sidebar
