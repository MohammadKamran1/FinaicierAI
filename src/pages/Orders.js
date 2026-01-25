import React, { useContext } from 'react'
import { useState } from 'react';
import { SidebarContext } from '../context/SidebarContext';
import OrderForm from '../components/OrderForm/OrderForm';

const Orders = () => {

  const [orders, setOrders] = useState([]);
  const {createOrder, setCreateOrder} = useContext(SidebarContext);

  return (
    <div className="p-4 flex flex-col">
      <div className="w-full border rounded-md min-h-40 p-4 bg-gray-50">
        <h1 className="font-semibold text-lg">Summary</h1>
        {
          orders.length === 0 ? (<p className="text-gray-500 text-sm italic">No Data to Summarize yet.</p>) : (<div></div>)
        }
      </div>
      <div className="flex flex-row-reverse mt-2">
        <button onClick={() => setCreateOrder(true)} className="border px-2 py-1 rounded-md text-sm bg-gray-50 hover:bg-[#163300] hover:text-white transition-all duration-300">Create Order</button>
      </div>
      <div className="mt-2">
        {
          orders.length === 0 ? (
            <div className="border-2 border-dashed py-10 text-center rounded-md">
              <p className="text-gray-400">No orders to display. Start by adding one!</p>
            </div>
          ) 
          : (<div className="">
            {
              orders.map((order) => (
                <div className="">
                  <div>
                    <h1>{order.title}</h1>
                    <p>{order.amount}</p>
                  </div>
                  <p>{order.description}</p>
                  <p>{order.date}</p>
                </div>
              ))
            }
          </div>)
        }
      </div>

      {
        createOrder && (
        <div className="absolute inset-0 bg-black/20 z-10">
          <div className="h-full w-full z-20 flex justify-center items-center">
            <OrderForm/>
          </div>
        </div>
      )
      }

    </div>
  )
}

export default Orders
