import React from 'react'
import menCollectionImage from '../../assets/hero-2.jpg'
import womenCollectionImage from '../../assets/hero-4.png'
import { Link } from 'react-router-dom'

const GenderCollectionSection = () => {
  return (
    <section className='py-16 px-4 lg:px-0'>
        <div className="container mx-auto flex flex-col md:flex-row gap-8">
            {/* Women's Collection */}
            <div className="relative flex-1">
                <img src={womenCollectionImage} alt="Women's Collection" className='w-full h-[700px] object-cover rounded-2xl'/>
                <div className="absolute bottom-8 left-8  text-white font-bold p-4 bg-white/5 rounded-lg">
                    <h2 className='text-3xl font-bold text-white mb-3 uppercase '>
                        Women's Collection
                    </h2>
                    <p className='text-1xl font-normal text-white mb-3 '>
                        Elegence Redefined
                    </p>
                    <Link to="/collections/all?gender=Women" className=' border-b-2 text-2xl uppercase'>Shop All</Link>
                </div>
            </div>

            {/* Men's Collection */}
            <div className="relative flex-1">
                <img src={menCollectionImage} alt="Men's Collection" className='w-full h-[700px] object-cover rounded-2xl'/>
                <div className="absolute bottom-8 left-8  text-white font-bold p-4 bg-white/5 rounded-lg">
                    <h2 className='text-3xl font-bold text-white mb-3 uppercase '>
                        Men's Collection
                    </h2>
                    <p className='text-1xl font-normal text-white mb-3 '>
                        Discover Timeless styles
                    </p>
                    <Link to="/collections/all?gender=Men" className=' border-b-2 text-2xl uppercase'>Shop All</Link>
                </div>
            </div>

        </div>
    </section>
  )
}

export default GenderCollectionSection