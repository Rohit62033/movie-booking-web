import React from 'react'
import { assets } from '../assets/assets'
import { ArrowRight, CalendarIcon,ClockIcon } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const HeroSection = () => {

const navigate = useNavigate();

  return (
    <div className='flex flex-col items-start justify-center gap-4 px-6 md:px-16 lg:px-36 bg-[url("/backgroundImage.png")] bg-cover bg-center h-screen'>

      <img src={assets.marvelLogo} alt="" className='max-h-6 lg:h-11 mt-20' />
      <h1 className='text-5xl md:text-[70px] md:leading-18 font-semibold' >Gurdians <br /> of the galaxy</h1>

<div className='flex items-center gap-4 text-gray-300'>
  <span>Action |Adventure |Sci-fic </span>
<div className='flex items-center gap-1'>

<CalendarIcon className='w-4.5 h-4.5'/>2018
</div>

<div className='flex items-center gap-1'>
  <ClockIcon className='w-4.5 h-4.5' />2h 8m</div>
</div>
<p className='max-w-md text-gray-300 '>In a post-apocalyptic world where cities ride on wheels and consume each other to survive, two people meet in London anc
try to stop a conspiracy.</p>

<button onClick={()=>{
  navigate('/movies')
}} className='bg-primary flex items-center rounded-full font-medium cursor-pointer px-6 py-3 transition hover:bg-primary-dull text-sm gap-1 '>Explore movies<ArrowRight className='w-5 h-5'></ArrowRight></button>
    </div>

  )
}

export default HeroSection