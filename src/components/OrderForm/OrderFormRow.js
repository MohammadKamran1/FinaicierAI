import React from 'react'

const OrderFormRow = () => {
  return (
    <div>
        <div className="grid grid-cols-[45%_15%_14%_24%] p-1 gap-1">
          <input 
          type="text"
          placeholder="Item Name"
          className="w-full text-start border px-1 rounded"
          />
          <input 
          type="number"
          placeholder="Qty"
          className="w-full text-center border rounded"
          />
          <input 
          type="number"
          placeholder="Rate"
          className="w-full text-center border rounded"
          />
          <input 
          type="number"
          placeholder="Amount"
          className="w-full text-center border rounded"
          />
        </div>
    </div>
  )
}

export default OrderFormRow
