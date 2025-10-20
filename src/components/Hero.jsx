import React from 'react'
import { motion } from 'framer-motion';
import { Typewriter } from "react-simple-typewriter";
import { assets } from "../assets/assets";

const Hero = () => {
  return (
    <motion.div 
    initial={{opacity:0, y:50}} 
    whileInView={{opacity:1, y:0}} 
    transition={{duration:0.6, ease:'easeOut'}}
    id='home'
    className='min-h-screen flex items-center pt-20 pb-16 bg-gradient-to-r from-[#1a1a1a] via-[#2d2d2d] to-[#1a1a1a]'
    >
      <div className='container mx-auto px-6 flex flex-col md:flex-row items-center justify-between'>
        {/* left side content*/}
        <div className='md:w-1/2 w-full mb-10 md:mb-0'>
            <h1 className='text-3xl md:text-5xl font-bold mb-3'>
                Hi, i'm <span>Pragyadeep Singh</span>
            </h1>
            <h2 className='text-2xl md:text-4xl font-semibold mb-3 text-[#8245ec]'>
                <Typewriter
                    words={[
                        "Fullstack Developer",
                        "UI/UX Developer",
                        "Blockchain Developer",
                        "Coder",
                    ]}
                    loop={0}
                    cursor
                    cursorStyle="|"
                    typeSpeed={100}
                    deleteSpeed={60}
                    delaySpeed={2000}
                />
            </h2>

            <p className='text-lg text-gray-300 leading-relaxed mb-8'>
                Creating smart web apps, exploring blockchain, and mastering algorithms daily.
            </p>

            <div className='flex gap-10 items-center'>
                <a href="https://drive.google.com/drive/home" target='_blank' className='px-5 py-3 bg-purple rounded-lg font-medium hover:bg-purple-700 transition duration-300'>Resume</a>
                <a href="#contact" className='rounded-lg py-3 px-5 border border-purple font-medium hover:bg-purple/20 transition duration-300'>Contact me</a>
            </div>
        </div>

        {/* right side image*/}
        <div className='md:w-1/2 w-full flex items-center justify-center'>
            <div className='relative w-64 h-64 md:w-80 md:h-80'>
                <div className='absolute inset-0 rounded-full bg-gradient-to-r from-purple to-pink opacity-60'>
                    <motion.img 
                    animate={{y:[0, -20, 0]}}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        repeatType: "loop",
                        ease: "easeInOut"
                    }}
                    className='relative rounded-full w-full h-full object-cover'
                    src={assets.profileImg}
                    />
                </div>
            </div>
        </div>
      </div>
    </motion.div>
  )
}

export default Hero;
