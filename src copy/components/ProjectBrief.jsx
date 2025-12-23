import React from 'react'

export default function ProjectBrief() {
  return (
    <div className='w-full h-screen flex flex-col p-20 gap-10'>
        <div className='flex font-black text-white text-3xl '>
            My Recent Projects
        </div>
         <div className='grid grid-cols-3 gap-10 items-center text-center'>
                <div className='flex flex-col'>
                    <img src='/projectVLab.gif' className='w-full h-60 object-cover rounded-2xl {/*opacity-50 hover:opacity-100*/}'></img>
                    <p className='mt-3 text-white text-center'>Virtual Lab Projects</p>
                </div>
                <div className='flex flex-col'>
                    <img src='/projectFigma.gif' className='w-full h-60 object-center rounded-2xl {/*opacity-50 hover:opacity-100*/}'></img>
                    <p className='mt-3 text-white text-center'>UI/UX Design: Route Finder</p>
                </div>
                <div className='flex flex-col'>
                    <img src='/projectDAC.gif' className='w-full h-60 object-center rounded-2xl {/*opacity-50 hover:opacity-100*/}'></img>
                    <p className='mt-3 text-white text-center'>Digital Economic Growth Dashboard</p>
                </div>
        </div>
    </div>
  )
}
