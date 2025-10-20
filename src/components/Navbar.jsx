import React from 'react';
import { useState } from 'react';
import { FaBars } from 'react-icons/fa';
import { FaXmark } from 'react-icons/fa6';
import {FaGithub, FaLinkedinIn} from 'react-icons/fa';
import {SiLeetcode} from 'react-icons/si';

const Navbar = () => {
    const [showMenu, setShowMenu] = useState(false);
    const toggleMenu = () => setShowMenu(!showMenu);

    const navLinks = [
        {href: '#home', label: 'Home'},
        {href: '#about', label: 'About'},
        {href: '#skills', label: 'Skills'},
        {href: '#project', label: 'Project'},
        {href: '#experience', label: 'Experience'},
        {href: '#contact', label: 'Contact'},
    ];

  return (
    <nav className='fixed w-full z-50 bg-dark-100/90 backdrop-blur-sm py-4 px-8 shadow-lg'>
        <div className='container mx-auto flex justify-between items-center'>
            <div className='text-lg font-semibold cursor-pointer'>
                <a href="#" className='text-3xl'>Pragyadeep
                    <span className='text-purple'>Singh</span>
                    <div className='w-4 h-4 rounded-full bg-purple'/>
                </a>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-10 text-lg">
                {navLinks.map((link) => (
                    <a key={link.href} href={link.href} className="relative text-white/80 transition duration-300 hover:text-purple group">
                        <span>{link.label}</span>
                        <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full"></span>
                    </a>
                ))}
            </div>

            <div className='hidden md:flex space-x-4'>
                <a href="https://github.com/itzpragyadeep" target='_blank' className='h-12 w-12 rounded-full bg-dark-300 flex items-center justify-center hover:bg-purple hover:text-white transition duration-300'>
                  <FaGithub className='text-2xl' />
                </a>

                <a href="https://www.linkedin.com/in/pragyadeep-singh-1816b926b/" target='_blank' className='h-12 w-12 rounded-full bg-dark-300 flex items-center justify-center  hover:bg-blue hover:text-white transition duration-300'>
                  <FaLinkedinIn className='text-2xl' />
                </a>

                <a href="https://leetcode.com/u/itzcodder/" target='_blank' className='h-12 w-12 rounded-full bg-dark-300 flex items-center justify-center text-orange-400 hover:bg-orange-400 hover:text-white transition duration-300'>
                  <SiLeetcode className='text-2xl'/>
                </a>
            </div>

            <div className='md:hidden flex items-center'>
                {
                    showMenu ? <FaXmark onClick={toggleMenu} className='text-2xl cursor-pointer text-white'/> : <FaBars  onClick={toggleMenu} className='text-2xl cursor-pointer text-white'/>
                }
            </div>
        </div>

        {/* Mobile Menu Dropdown */}
            {showMenu && (
                <div className="md:hidden mt-0 bg-dark-300 rounded-b-lg p-6 flex flex-col space-y-6 text-center animate-slideDown">
                    {navLinks.map((link) => (
                        <a
                        key={link.href}
                        href={link.href}
                        onClick={toggleMenu}
                        className="text-white/80 hover:text-purple transition duration-300"
                        >
                        {link.label}
                        </a>
                    ))}
                </div>
            )}
    </nav>
  )
}

export default Navbar;
