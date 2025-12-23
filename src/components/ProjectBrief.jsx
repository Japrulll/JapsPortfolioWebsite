import React from 'react'

export default function ProjectBrief() {
  return (
    <div className='w-full flex flex-col px-4 sm:px-8 lg:px-20 py-10 gap-10'>
        <div className='flex flex-col sm:flex-row gap-4 sm:gap-0 font-black sm:justify-between sm:items-center'>
            <p className='text-white text-2xl sm:text-3xl'>
                My Recent{' '}
                <span className='text-emerald-500 [text-shadow:0_0px_20px_rgb(110_231_183/0.8)]'>Projects</span>
            </p>
            <a className='self-start sm:self-auto cursor-pointer rounded-full border-2 border-emerald-500
                        py-2 px-5 text-xs text-white font-medium hover:bg-emerald-500 duration-300'>
                Explore More
            </a>
        </div>
         <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8'>
                <div className='flex flex-col'>
                    <img src='/projectVLab.gif' className='w-full h-60 object-cover rounded-t-2xl {/*opacity-50 hover:opacity-100*/}'></img>
                    <div className='flex bg-white/20 p-7 rounded-b-2xl items-center justify-between'>
                        <p className='text-white text-xs text-start'>Virtual Laboratorium Project
                            <p className='text-[18px] font-black'>Nature Lab Prototype</p>
                        </p>
                        <a 
                        href="https://dummy-beta-one.vercel.app/" 
                        target="_blank"
                        className='cursor-pointer rounded-4xl border-2 border-emerald-500 py-2 px-5 
                        text-xs text-white font-medium hover:bg-emerald-500 hover:text-white hover:duration-500'>View Project</a>
                    </div>
                </div>
                <div className='flex flex-col'>
                    <img src='/projectFigma.gif' className='w-full h-60 object-center rounded-t-2xl {/*opacity-50 hover:opacity-100*/}'></img>
                    <div className='flex bg-white/20 p-7 rounded-b-2xl items-center justify-between'>
                        <p className='text-white text-xs text-start'>UI/UX Design Project
                            <p className='text-[18px] font-black'>G-Maps-like Route Finder</p>
                        </p>
                        <a
                        href="https://www.figma.com/proto/0UI4RR0VoMc6shHD5kxFzh/KomuID?page-id=139%3A141&node-id=423-5936&p=f&viewport=-201%2C-478%2C0.23&t=ykqcNhHnHZ3rJOms-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=172%3A646" 
                        target="_blank" 
                        className='cursor-pointer rounded-4xl border-2 border-emerald-500 py-2 px-5 
                        text-xs text-white font-medium hover:bg-emerald-500 hover:text-white hover:duration-500'>View Project</a>
                    </div>
                </div>
                <div className='flex flex-col'>
                    <img src='/projectDAC.gif' className='w-full h-60 object-center rounded-t-2xl {/*opacity-50 hover:opacity-100*/}'></img>
                    <div className='flex bg-white/20 p-7 rounded-b-2xl items-center justify-between'>
                        <p className='text-white text-xs text-start'>Dashboard Analytics Project
                            <p className='text-[18px] font-black'>Digital Economy Growth</p>
                        </p>    
                        <a
                        href="https://dashboard-analytics-data-slayerr.vercel.app/" 
                        target="_blank" 
                        className='cursor-pointer rounded-4xl border-2 border-emerald-500 py-2 px-5 
                        text-xs text-white font-medium hover:bg-emerald-500 hover:text-white hover:duration-500'>View Project</a>
                    </div>
                </div>
        </div>
    </div>
  )
}
