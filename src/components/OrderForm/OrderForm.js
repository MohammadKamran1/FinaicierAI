import React, { useContext } from 'react'
import OrderFormRow from './OrderFormRow'
import { SidebarContext } from '../../context/SidebarContext'

const OrderForm = () => {

  const {orderFormRow, setOrderFormRow} = useContext(SidebarContext);

  return (
    <div className="w-full">
      <form className="w-2/5 mx-auto bg-white rounded-md p-4">

        <div className="flex justify-between space-x-3 text-sm">
          {/* Top Left */}
          <div className="flex flex-col">
            <div>
              <label>
              <p>From</p>
              <input className="border rounded px-[2px]"
              type="text"
              placeholder="Who is this from?"
              />
              </label>
            </div>
            <div>
              <label>
              <p>Bill To</p>
              <input className="border rounded px-[2px]"
              type="text"
              placeholder="Who is this to?"
              />
              </label>
            </div>
          </div>

          {/* Top Right */}
          <div className="flex flex-col">
            <div>
              <label>
              <p>Date</p>
              <input className="border rounded px-[2px]"
              type="text"
              />
            </label>
            </div>

            <div>
              <label>
              <p>Payment Terms</p>
              <input className="border rounded px-[2px]"
              type="text"
              />
              </label>
            </div>

            <div>
              <label>
              <p>Due Date</p>
              <input className="border rounded px-[2px]"
              type="date" min="01-01-2026"
              />
              </label>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-[45%_15%_15%_25%] border px-2 py-1 mt-2 text-white rounded-md bg-[#132144]">
          <div>Item</div>
          <div className="text-center">Quantity</div>
          <div className="text-center">Rate</div>
          <div className="text-center">Amount</div>
        </div>

        {
          orderFormRow.map((eachRow) => {
            return <OrderFormRow/>
          })
        }


        <button className="text-sm px-2 ml-1 rounded text-green-950 border"
        onClick={() => setOrderFormRow((prev) => [...prev, {}])}>
          + Line Item
        </button>

        <form className="flex space-x-6 items-center mt-3 px-1">
          <div className="w-2/3">
            <label>
              <p>Notes</p>
              <textarea type="text"
              className="w-full border"
              />
            </label>
          </div>
          <div className="">
            <label>
              <p>Subtotal</p>
              {`$568`}
            </label>
          </div>
        </form>

        <div className="flex flex-row-reverse">
          <button className="border px-2 py-1 bg-green-800 text-white rounded mr-1">Create</button>
        </div>

      </form>

    </div>
  )
}

export default OrderForm
