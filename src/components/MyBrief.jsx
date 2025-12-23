import React from 'react';
import arrDown from '../assets/arrow_down.svg';
import myIMG from '../assets/myPortraitFix.png';

const handleScroll = () => {
    // Cari elemen dengan ID 'target-section' (Nanti kita buat ID ini di bawah)
    const element = document.getElementById('target-section');
    if (element) {
        // Perintah scroll halus
        element.scrollIntoView({ behavior: 'smooth' });
    }
};


export default function MyBrief() {
  return (
    <div className='w-full grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-10 px-4 sm:px-8 lg:px-20 items-center'>
        <div className='w-full h-100 '>
            <p className='font-black text-4xl sm:text-5xl lg:text-6xl text-white'>
                Hello, I'm
            </p>
            <p className='font-black text-4xl sm:text-5xl lg:text-6xl text-emerald-500 [text-shadow:0_0px_20px_rgb(110_231_183/0.8)]'>
                    Ananda Fajrul Zidan!
            </p>
            <p className='font-bold text-white mt-5'>
                Welcome to my official portfolio! 
            </p>
            <p className='font-thin text-white max-w-xl leading-relaxed'>
                    Here, you can explore my professional{' '}
                    <span className='font-black text-emerald-400 [text-shadow:0_0px_20px_rgb(110_231_183/0.8)]'>experiences</span>
                    <span>, completed and ongoing {' '}</span>
                    <span className='font-black text-emerald-400 [text-shadow:0_0px_20px_rgb(110_231_183/0.8)]'>projects</span>
                    <span>, and {' '}</span>    
                    <span className='font-black text-emerald-400 [text-shadow:0_0px_20px_rgb(110_231_183/0.8)]'>technical stacks {' '}</span>
                    <span>that I utilize.</span>
            </p>
            <div className='flex flex-col sm:flex-row gap-4 mt-8'>
                <a 
                href='/CV_Fajrul.pdf'
                download="CV_Fajrul.pdf"
                className=' bg-emerald-500 cursor-pointer mt-2 rounded-2xl py-3 px-6 font-black 
                text-emerald-950 hover:scale-110 hover:shadow-[0_0_20px_rgba(110,231,183,0.7)]'>Download CV</a> 
                <button onClick={handleScroll} className='flex items-center gap-2 bg-transparent border-2 border-emerald-200 
                cursor-pointer mt-2 rounded-2xl py-3 px-5 font-black text-emerald-100 hover:scale-110 hover:shadow-[0_0_20px_rgba(110,231,183,0.7)]'>
                    Explore More 
                    <img src={arrDown} alt="arrow down" className="w-5 h-5" />
                </button>
            </div> 
        </div>

        <div className='flex justify-center lg:justify-end mt-0 lg:mt-0 '> {/* Container pembungkus */}
    
            <img 
                src={myIMG} 
                alt="my portrait" 
                className="
                    w-full            /* Lebar mengikuti container tapi... */
                    max-w-md          /* ...DIBATASI maksimal segini (sekitar 400px) */
                    aspect-2/      /* Memaksa rasio portrait (tinggi > lebar) */
                    object-cover      /* Memotong sisa gambar dgn rapi */
                    object-top        /* FOKUS ke atas (supaya kepala tidak kepotong) */
                    rounded-3xl       /* Sudut membulat biar modern */
                " 
            />

        </div>
    </div>
        
  )
}
