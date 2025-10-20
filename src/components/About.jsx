import React from 'react';
import { motion } from 'framer-motion';
import { aboutInfo, assets } from "../assets/assets";

const About = () => {
  return (
    <motion.div
    initial={{opacity:0, y:50}} 
    whileInView={{opacity:1, y:0}} 
    transition={{duration:0.6, ease:'easeOut'}}
    viewport={{once:true}}
    id='about'
    className='py-20 bg-dark-200'
    >
      {/* heading */}
        <div className='container mx-auto px-6'>
            <h2 className='text-3xl font-bold text-center mb-2'>About
                <span className='text-purple'>Me</span>
            </h2>
            <p className='text-gray-400 text-xl text-center max-w-2xl mx-auto mb-16'>Get to know more about my background and passion</p>
        </div>

        {/* my journey */}
        <div className='flex flex-col md:flex-row items-center gap-12 px-10'>
            <div className='md:w-1/2 rounded-2xl overflow-hidden px-10'>
              <motion.img 
              initial={{opacity:0, y:50}} 
              whileInView={{opacity:1, y:0}} 
              transition={{duration:0.9, ease:'easeOut'}}
              viewport={{once:false, amount:0.2}}
              className='w-full h-full object-fit rounded-2xl'
              src={assets.profileImg}/>
            </div>

            <motion.div
              initial={{opacity:0, y:50}} 
              whileInView={{opacity:1, y:0}} 
              transition={{duration:0.9, ease:'easeOut'}}
              viewport={{once:false, amount:0.2}}
              className='md:w-1/2 '
            >
              <div className='rounded-2xl p-6'>
                <h3 className='text-2xl font-semibold mb-6'>My Journey</h3>
                <p className='text-gray-300 mb-4 text-xl'>I’m a passionate full-stack developer exploring blockchain and solving challenges daily. I love building efficient, modern web apps that merge creativity with logic.</p>
                <p className='text-gray-300 mb-8 text-xl'>Exploring the intersection of web technology, blockchain innovation, and algorithmic logic.</p>

                {/* cards */}
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                  {
                    aboutInfo.map((data, index)=>(
                      <div key={index} className='bg-dark-300 rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-2 cursor-pointer'>
                        <div className='text-purple mb-4 text-4xl'>
                          <data.icon/>
                        </div>
                        <h3 className='text-xl font-bold mb-2'>{data.title}</h3>
                        <p className='text-gray-300'>{data.description}</p>
                      </div>
                    ))
                  }
                </div>
              </div>
            </motion.div>
        </div>
    </motion.div>
  )
}

export default About;
