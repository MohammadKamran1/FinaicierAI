import React from 'react'

const TestCard = ({name,review,rating}) => {
  return (
    <div>
        <div className="bg-[#EDEFEB] w-full flex flex-col space-y-2 rounded-lg p-4 relative">
        <div className="flex items-center gap-2">
            <img src={`https://ui-avatars.com/api/?name=${name}`} alt="" className="rounded-full size-10"/>
            <p className="text-xl font-semibold">{name}</p>
        </div>
        <div clasName="">
            <p className="italic py-2">{review}</p>
            <p className="">{rating}</p>
        </div>
    </div>
    </div>
  )
}

export default TestCard
