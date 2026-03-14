import React from 'react'
import { MdOutlineWavingHand } from 'react-icons/md'

export default function NotFound() {
  return (
    <div className='bg-danger h-screen flex justify-center items-center text-center text-white text-2xl gap-2'>
      Page Not Found
      <MdOutlineWavingHand />
    </div>
  )
}
