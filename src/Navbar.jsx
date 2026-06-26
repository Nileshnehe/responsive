import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'

const Navbar = () => {

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  return (
    <nav className='border-border-subtle bg-bg-elevated/ bg-bg-card shadow-b-card   p-4'>
      <div className='max-w-6xl mx-auto flex justify-between items-center'>
        <div className='font-bold flex items-center justify-center  text-2xl bg-accent-warm w-12 h-12 rounded-full'>NN</div>

        {/* Desktop menue */}

        <ul className='hidden md:flex space-x-8'>
          <li><a href="about" className='hover:text-text-secondary'>About</a></li>
          <li><a href="skills" className='hover:text-text-secondary'>Skills</a></li>
          <li><a href="project" className='hover:text-text-secondary'>Project</a></li>
        </ul>

        <button
        className='md:hidden'
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28}/> : <Menu size={28}/> }
          </button>
      </div>

      {/* Mobile Menu */}

      {isMobileMenuOpen && (
        <div className='md:hidden mt-4 bg-bg-elevated border-1 shadow-accent-primary rounded-lg p-4 transition-all'>
          <ul className='flex flex-col space-y-4 text-center'>
            <li><a href="#about" className='block hover:text-text-secondary'>About</a></li>
            <li><a href="#skills" className='block hover:text-text-secondary'>Skills</a></li>
            <li><a href="#projects" className='block hover:text-text-secondary'>Projects</a></li>
          </ul>
        </div>
      )}
    </nav>
  )
}

export default Navbar