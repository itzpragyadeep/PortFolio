import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaGithub, FaLinkedinIn, FaMapMarkedAlt, FaPhone, FaTwitter } from 'react-icons/fa';
import {SiLeetcode} from 'react-icons/si';
import emailjs from '@emailjs/browser';

const Contact = () => {

  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();
    const publicKey = "2wrBSvdVYlQALLqdB";
    const serviceId = "service_ceoqf5a";
    const templateId = "template_xwvsazc";

    emailjs.sendForm(serviceId, templateId, form.current, {publicKey})
      .then((result) => {
          console.log(result.text);
          alert("Message sent successfully!");
          form.current.reset();
      }, (error) => {
          console.log(error.text);
          alert("Failed to send message. Try again!");
      });
  };

  return (
    <motion.div
    initial={{opacity:0, y:50}} 
    whileInView={{opacity:1, y:0}} 
    transition={{duration:0.9, ease:'easeOut'}}
    viewport={{once:false, amount:0.2}}
    id='contact'
    className='py-20 bg-dark-200'
    >
      <div className='container mx-auto px-6'>
        <h2 className='text-3xl font-bold text-center'>
          Get In <span className='text-purple'>Touch</span>
        </h2>
        <p className='text-xl text-gray-400 text-center pt-3 mb-10'>Have a project in mind or want to collaborate? Let's talk!</p>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 mx-auto max-w-5xl'>
          {/* contact form */}
          <div>
            <form ref={form} onSubmit={sendEmail} className='space-y-6'>
              <div>
                <label htmlFor="name" className='block text-gray-300 mb-2'>Your Name</label>
                <input
                  name="from_name"
                  className='w-full bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none'
                  type="text"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label htmlFor="email" className='block text-gray-300 mb-2'>Email Address</label>
                <input
                  name="from_email"
                  className='w-full bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none'
                  type="email"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label htmlFor="message" className='block text-gray-300 mb-2'>Your Message</label>
                <textarea
                  name="message"
                  className='w-full bg-dark-300 border h-40 border-dark-400 rounded-lg px-4 py-3 outline-none'
                  placeholder="Enter your message"
                />
              </div>

              <button type='submit' className='w-full px-6 py-3 bg-purple rounded-lg font-medium hover:bg-purple-700 transition duration-300 cursor-pointer'>Send Message</button>
            </form>
          </div>
          {/* contact info */}
          <div className='space-y-8'>
            <div className='flex items-start'>
              <div className='text-purple text-3xl mr-4'>
                <FaMapMarkedAlt />
              </div>
              <div>
                <h3 className='text-lg font-semibold'>Location</h3>
                <p className='text-gray-400'>Bareilly, Uttar Pradesh, India</p>
              </div>
            </div>

            <div className='flex items-start'>
              <div className='text-purple text-3xl mr-4'>
                <FaEnvelope />
              </div>
              <div>
                <h3 className='text-lg font-semibold'>Email</h3>
                <p className='text-gray-400'>pragyadeep04@gmail.com</p>
              </div>
            </div>

            <div className='flex items-start'>
              <div className='text-purple text-3xl mr-4'>
                <FaPhone />
              </div>
              <div>
                <h3 className='text-lg font-semibold'>Phone</h3>
                <p className='text-gray-400'>+91-7819839108</p>
              </div>
            </div>

            <div className='pt-4'>
              <h3 className='text-lg mb-4 font-semibold'>Follow Me</h3>
              <div className='flex space-x-4'>
                <a href="https://github.com/itzpragyadeep" target='_blank' className='h-12 w-12 rounded-full bg-dark-300 flex items-center justify-center hover:bg-purple hover:text-white transition duration-300'>
                  <FaGithub />
                </a>

                <a href="https://www.linkedin.com/in/pragyadeep-singh-1816b926b/" target='_blank' className='h-12 w-12 rounded-full bg-dark-300 flex items-center justify-center  hover:bg-blue hover:text-white transition duration-300'>
                  <FaLinkedinIn />
                </a>

                <a href="https://leetcode.com/u/itzcodder/" target='_blank' className='h-12 w-12 rounded-full bg-dark-300 flex items-center justify-center text-orange-400 hover:bg-orange-400 hover:text-white transition duration-300'>
                  <SiLeetcode />
                </a>

                <a href="" target='_blank' className='h-12 w-12 rounded-full bg-dark-300 flex items-center justify-center text-blue hover:bg-blue hover:text-white transition duration-300'>
                  <FaTwitter />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default Contact;