import React from 'react'
import Navbar from './Navbar'
import Intro from './Intro'

const PracticePage = () => {
    return (
        <div className='min-h-screen bg-bg-base text-accent-primary'>
            <Navbar />
            <Intro />
        </div>
    )
}

export default PracticePage