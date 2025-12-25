import React from 'react'
import baluchHero from '../../assets/hero-1.jpg'
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <section className='relative'>
        <img src={baluchHero} alt="Baluch" className='w-full h-[400px] md:h-[600px] lg:h-[750px] object-cover lg:object-[50%_15%]' />
        <div className='absolute inset-0 bg-black/5 flex items-center justify-center'>
            <div className="text-center text-white p-6">
                <h1 className='text-4xl md:text-8xl lg:9xl font-bold tracking-tighter uppercase mb-4'>From the Zimal,
                    <br /> we rise
                </h1>
                <p className='text-sm tracking-tighter md:text-lg mb-6 capitalize'>Born from the mountains of Balochistan — Zimal blends heritage and modern design into timeless fashion. </p>
                <Link to="collections/all" className='bg-white text-gray-950 px-7 py-3 rounded-lg text-lg uppercase'>
                Shop All
                </Link>
            </div>
        </div>
    </section>
  )
}

export default Hero