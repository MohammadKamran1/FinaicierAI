import React from 'react'
import { GiFallingStar } from "react-icons/gi";

const StatCards = ({icon, orderstatus, value}) => {
  return (
    <div>
        <div className="bg-[#EDEFEB] rounded-md p-2">
            <div className="flex items-center  justify-between">
               <div className="flex items-center gap-1">
                    <p>{icon}</p>
                    <p>{orderstatus}</p>
               </div>
               <div>
                    <p className="text-">{value}</p>
               </div>
            </div>
        </div>
    </div>
  )
}

export default StatCards
