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
    const toolsData = [
    { name: 'React', type: 'Framework', logo: reactLogo },
    { name: 'Vite', type: 'Framework', logo: viteLogo },
    { name: 'Django', type: 'Framework', logo: djangoLogo },
    { name: 'Next.js', type: 'Framework', logo: nextjsLogo },
    { name: 'Tableau', type: 'Software', logo: tablLogo },
    { name: 'Figma', type: 'Software', logo: figmaLogo },
    { name: 'MySQL', type: 'Language', logo: mysqlLogo },
    { name: 'Python', type: 'Language', logo: pythonLogo },
    { name: 'Java', type: 'Language', logo: javaLogo },
    { name: 'JavaScript', type: 'Language', logo: javascriptLogo },
    { name: 'C', type: 'Language', logo: CLogo },
    { name: 'HTML', type: 'Language', logo: htmlLogo },
    ];

    // const containerRef = useRef();

    // useEffect(() => {
    //     // Make sure the ref exists
    //     if (!containerRef.current) return;

    //     // Find the scrolling container (the one with overflow-y-auto)
    //     const scroller = document.querySelector('.overflow-y-auto');

    //     const tools = Array.from(containerRef.current.children);
        
    //     // Set initial state
    //     gsap.set(tools, { y: 100, opacity: 0 });
        
    //     // Create the animation
    //     const animation = gsap.to(tools, {
    //         y: 0,
    //         opacity: 1,
    //         duration: 2,
    //         stagger: 0.1,
    //         ease: 'power3.out',
    //         scrollTrigger: {
    //             trigger: containerRef.current,
    //             scroller: scroller, // Tell ScrollTrigger to watch this element instead of window
    //             start: 'top 80%',
    //             end: 'bottom 20%',
    //             toggleActions: 'play none none reverse',
    //             scrub: 1.25,
    //             onEnter: () => console.log('Animation triggered!'),
    //         }
    //     });

    //     // Cleanup function
    //     return () => {
    //         animation.scrollTrigger?.kill();
    //         animation.kill();
    //     };
    // }, []);
    const containerRef = useRef();

    useEffect(() => {
        if (!containerRef.current) return;

        const scroller = document.querySelector('.overflow-y-auto');
        const tools = Array.from(containerRef.current.children);

        gsap.set(tools, { y: 100, opacity: 0 });

        const animation = gsap.to(tools, {
            y: 0,
            opacity: 1,
            duration: 2,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: containerRef.current,
                scroller: scroller,
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse',
                scrub:1.25,
                onEnter: () => console.log('Animation triggered!'),
            }
        });

        return () => animation.kill();
    }, []);

    return (
        <div 
            className='w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 text-white mx-auto justify-evenly p-10' 
            ref={containerRef} 
        >
            {toolsData.map((tool, index) => (
            <div
            key={index}
            className="bg-white/10 rounded-xl p-4 flex items-center gap-3 hover:bg-white/20 ">
                <img
                    src={tool.logo}
                    alt={tool.name}
                    className="w-10 h-10 sm:w-12 sm:h-12"
                />

                <div>
                    <p className="font-bold text-sm sm:text-base">
                    {tool.name}
                    </p>
                    <p className="text-xs text-white/70">
                    {tool.type}
                    </p>
                </div>
            </div>
        ))}

        </div>
    )
}