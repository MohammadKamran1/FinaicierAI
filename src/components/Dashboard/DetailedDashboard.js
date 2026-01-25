import React from 'react'
import { MdOutlinePendingActions } from "react-icons/md";
import { IoCheckmarkDoneCircle } from "react-icons/io5";
import { GiFallingStar } from "react-icons/gi";
import StatCards from './StatCards';
import RevenueChart from './RevenueChart';

const DetailedDashboard = () => {
  return (
    <div>
        <div className="flex flex-row-reverse text-xs">
            <select className="border-2 rounded-sm">
                <option default>This Month</option>
                <option>Last 3 Months</option>
                <option>Last 6 Months</option>
                <option>Last 1 year</option>
            </select>
        </div>
        <div className="min-h-20 mt-2 rounded-md p-3 bg-[#234f00] text-white">
            <div className="flex justify-between px-1">
                <h1>Total Revenue</h1>
            </div>
            <h2 className="text-3xl bg-opacity-10 bg-gray-50 my-1 p-1 rounded-md">$340.5</h2>
        </div>
        <div className="rounded-md mt-4 grid md:grid-cols-3 grid-cols-2 gap-2">
            <StatCards icon={<GiFallingStar/>} orderstatus={"Total Orders"} value={45}/>
            <StatCards icon={<MdOutlinePendingActions/>} orderstatus={"Pending Orders"} value={20}/>
            <StatCards icon={<IoCheckmarkDoneCircle/>} orderstatus={"Completed Orders"} value={38}/>
        </div>
        <div className="mt-6 w-full">
            <RevenueChart/>
        </div>
        <div className="mt-6 w-full">
            <RevenueChart/>
        </div>
    </div>
  )
}

export default DetailedDashboard
