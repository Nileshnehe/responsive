import React from 'react'

const Intro = () => {
    return (
        <main className='max-w-6xl m-auto p-6 mt-10 '>
            {/* Intro text */}
            <section className='text-center mb-16'>
                <h2 className='text-3xl font-bold mb-4'>About Me</h2>
                <p>I am passionate software developer...</p>
            </section>

            {/* Boxes */}
            <section>
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
                    <div className='bg-bg-card p-6 rounded-xl border border-border-focus/10 shadow shadow-card '>
                        <h2 className='text-2xl font-bold text-blue-400'>1+</h2>
                        <p className='text-accent-warm'>Years Learning</p>
                    </div>

                    <div className='bg-bg-card p-6 rounded-xl border border-border-focus/10 shadow shadow-card '>
                        <h2 className='text-2xl font-bold text-blue-400'>5+</h2>
                        <p className='text-accent-warm'>Projects Built</p>
                    </div>
                    <div className='bg-bg-card p-6 rounded-xl border border-border-focus/10 shadow shadow-card '>
                        <h2 className='text-2xl font-bold text-blue-400'>GenAI</h2>
                        <p className='text-accent-warm'>Specialization</p>
                    </div>

                    <div className='bg-bg-card p-6 rounded-xl border border-border-focus/10 shadow shadow-card '>
                        <h2 className='text-2xl font-bold text-blue-400'>1+</h2>
                        <p className='text-accent-warm'>Years Learning</p>
                    </div>
                </div>
            </section>
        </main>
    )
}

export default Intro