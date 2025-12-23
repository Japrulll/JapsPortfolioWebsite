import React, { useRef, useEffect } from 'react'
import reactLogo from '../assets/react.svg';
import viteLogo from '../assets/vite.svg';
import figmaLogo from '../assets/figma.svg';
import nextjsLogo from '../assets/nextjs.svg';
import djangoLogo from '../assets/django.svg';
import mysqlLogo from '../assets/mysql.svg';
import pythonLogo from '../assets/python.svg';
import CLogo from '../assets/C.svg';
import javaLogo from '../assets/java.svg';
import javascriptLogo from '../assets/javascript.svg';
import htmlLogo from '../assets/html.svg';
import tablLogo from '../assets/tableau.svg';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function UsedTools() {
    const containerRef = useRef();

    useEffect(() => {
        // Make sure the ref exists
        if (!containerRef.current) return;

        // Find the scrolling container (the one with overflow-y-auto)
        const scroller = document.querySelector('.overflow-y-auto');

        const tools = Array.from(containerRef.current.children);
        
        // Set initial state
        gsap.set(tools, { y: 100, opacity: 0 });
        
        // Create the animation
        const animation = gsap.to(tools, {
            y: 0,
            opacity: 1,
            duration: 2,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: containerRef.current,
                scroller: scroller, // Tell ScrollTrigger to watch this element instead of window
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse',
                scrub: 1.25,
                onEnter: () => console.log('Animation triggered!'),
            }
        });

        // Cleanup function
        return () => {
            animation.scrollTrigger?.kill();
            animation.kill();
        };
    }, []);

    return (
        <div 
            className='w-full grid grid-cols-6 gap-8 text-white mx-auto justify-evenly p-10' 
            ref={containerRef} 
        >
            {/* Box 1 */}
            <div className='flex w-full bg-white/10 px-4 py-5 rounded-xl'>
                <div className='grid grid-cols-[1fr_2fr] gap-3'>
                    <img src={reactLogo} alt="React" className="w-15 h-15" />
                    <div>
                        <p className='text-2xl font-black'>React</p>
                        <p className='text-xs text-white/80'>Framework</p>
                    </div>
                </div>
            </div>

            {/* Box 2 */}
            <div className='flex w-full bg-white/10 px-4 py-5 rounded-xl'>
                <div className='grid grid-cols-[1fr_2fr] gap-3'>
                    <img src={viteLogo} alt="Vite" className="w-15 h-15" />
                    <div>
                        <p className='text-2xl font-black'>Vite</p>
                        <p className='text-xs text-white/80'>Framework</p>
                    </div>
                </div>
            </div>

            {/* Box 3 */}
            <div className='flex w-full bg-white/10 px-4 py-5 rounded-xl'>
                <div className='grid grid-cols-[1fr_2fr] gap-3'>
                    <img src={djangoLogo} alt="Django" className="w-15 h-15" />
                    <div>
                        <p className='text-2xl font-black'>Django</p>
                        <p className='text-xs text-white/80'>Framework</p>
                    </div>
                </div>
            </div>

            {/* Box 4 */}
            <div className='flex w-full bg-white/10 px-4 py-5 rounded-xl'>
                <div className='grid grid-cols-[1fr_2fr] gap-3'>
                    <img src={nextjsLogo} alt="Next" className="w-15 h-15" />
                    <div>
                        <p className='text-2xl font-black'>Next.js</p>
                        <p className='text-xs text-white/80'>Framework</p>
                    </div>
                </div>
            </div>

            {/* Box 5 */}
            <div className='flex w-full bg-white/10 px-4 py-5 rounded-xl'>
                <div className='grid grid-cols-[1fr_2fr] gap-3'>
                    <img src={tablLogo} alt="Tableau" className="w-15 h-15" />
                    <div>
                        <p className='text-2xl font-black'>Tableau</p>
                        <p className='text-xs text-white/80'>Software</p>
                    </div>
                </div>
            </div>

            {/* Box 6 */}
            <div className='flex w-full bg-white/10 px-4 py-5 rounded-xl'>
                <div className='grid grid-cols-[1fr_2fr] gap-3'>
                    <img src={figmaLogo} alt="Figma" className="w-15 h-15" />
                    <div>
                        <p className='text-2xl font-black'>Figma</p>
                        <p className='text-xs text-white/80'>Software</p>
                    </div>
                </div>
            </div>

            {/* Box 7 */}
            <div className='flex w-full bg-white/10 px-4 py-5 rounded-xl'>
                <div className='grid grid-cols-[1fr_2fr] gap-3'>
                    <img src={mysqlLogo} alt="MySQL" className="w-15 h-15" />
                    <div>
                        <p className='text-2xl font-black'>MySQL</p>
                        <p className='text-xs text-white/80'>Language</p>
                    </div>
                </div>
            </div>

            {/* Box 8 */}
            <div className='flex w-full bg-white/10 px-4 py-5 rounded-xl'>
                <div className='grid grid-cols-[1fr_2fr] gap-3'>
                    <img src={pythonLogo} alt="Python" className="w-15 h-15" />
                    <div>
                        <p className='text-2xl font-black'>Python</p>
                        <p className='text-xs text-white/80'>Language</p>
                    </div>
                </div>
            </div>

            {/* Box 9 */}
            <div className='flex w-full bg-white/10 px-4 py-5 rounded-xl'>
                <div className='grid grid-cols-[1fr_2fr] gap-3'>
                    <img src={javaLogo} alt="Java" className="w-15 h-15" />
                    <div>
                        <p className='text-2xl font-black'>Java</p>
                        <p className='text-xs text-white/80'>Language</p>
                    </div>
                </div>
            </div>

            {/* Box 10 */}
            <div className='flex w-full bg-white/10 px-4 py-5 rounded-xl'>
                <div className='grid grid-cols-[1fr_2fr] gap-3'>
                    <img src={javascriptLogo} alt="JS" className="w-15 h-15" />
                    <div>
                        <p className='text-2xl font-black'>J-script</p>
                        <p className='text-xs text-white/80'>Language</p>
                    </div>
                </div>
            </div>

            {/* Box 11 */}
            <div className='flex w-full bg-white/10 px-4 py-5 rounded-xl'>
                <div className='grid grid-cols-[1fr_2fr] gap-3'>
                    <img src={CLogo} alt="C" className="w-15 h-15" />
                    <div>
                        <p className='text-2xl font-black'>C</p>
                        <p className='text-xs text-white/80'>Language</p>
                    </div>
                </div>
            </div>

            {/* Box 12 */}
            <div className='flex w-full bg-white/10 px-4 py-5 rounded-xl'>
                <div className='grid grid-cols-[1fr_2fr] gap-3'>
                    <img src={htmlLogo} alt="HTML" className="w-15 h-15" />
                    <div>
                        <p className='text-2xl font-black'>HTML</p>
                        <p className='text-xs text-white/80'>Language</p>
                    </div>
                </div>
            </div>

        </div>
    )
}