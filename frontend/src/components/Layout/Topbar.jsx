import React from 'react'
import { IoLogoInstagram } from 'react-icons/io'
import { RiTwitterXLine } from 'react-icons/ri'
import { TbBrandMeta } from 'react-icons/tb'

const Topbar = () => {
  return (
    <div className='bg-baluch-red text-white'>
        <div className="container mx-auto flex justify-between items-center py-3 px-4">
            <div className='hidden md:flex items-center space-x-4'>
                <a href="https://www.facebook.com" className='hover:text-gray-300' target='_blank'>
                    <TbBrandMeta className='h-5 w-5'/>
                </a>
                <a href="https://www.instagram.com" className='hover:text-gray-300' target='_blank'>
                    <IoLogoInstagram className='h-5 w-5'/>
                </a>
                <a href="https://www.x.com" className='hover:text-gray-300' target='_blank'>
                    <RiTwitterXLine className='h-4 w-4'/>
                </a>
            </div>
            <div className="text-sm text-center flex-grow">
                <span>We ship worldwide - Fast and reliable shipping!</span>
            </div>
            <div className="text-sm hidden md:block">
                <a href="tel:+923041112233">+92304-1112233</a>
            </div>
        </div>
    </div>
  )
}

export default Topbar