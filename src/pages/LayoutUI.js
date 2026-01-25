import React from 'react'
import { Outlet } from "react-router-dom";
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

const LayoutUI = () => {
  return (
    <div className="flex flex-1">
      <div className="w-52 md:w-72">
        <Sidebar/>
      </div>
      <div className="w-full flex flex-col h-screen">
        <Navbar/>
        <div className="w-full overflow-y-auto">
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default LayoutUI
