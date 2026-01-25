import React from 'react'
import DetailedDashboard from "../components/Dashboard/DetailedDashboard";

const Dashboard = () => {
  return (
    <div className="w-full p-4 overflow-y-scroll">
      <h1 className="text-2xl font-bold text-gray-600">Welcome Back, Kamran 👋</h1>
      <p className="text-sm text-gray-500 mt-1">Here’s an overview of your business</p>
      <DetailedDashboard/>
    </div>
  )
}

export default Dashboard
