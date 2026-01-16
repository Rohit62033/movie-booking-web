import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { assets, dummyDateTimeData, dummyShowsData } from '../assets/assets';
import Loading from '../components/Loading';
import { ArrowRight, ClockIcon } from 'lucide-react';
import isoTimeFormat from '../lib/isoTimeFormat';
import BlurCircle from '../components/BlurCircle';
import toast from 'react-hot-toast';

const SeatLayout = () => {

  const seatConfig = {
    A: 9,
    B: 9,
    C: 18,
    D: 18,
    E: 18,
    F: 18,
    G: 18,
    H: 18
  }

  const seatGroups = [
    ["A", "B"],       // group 1
    ["C", "D"],       // group 2
    ["E", "F", "G"],   // group 3
    // group 4 (optional)
  ];


  const { id, date } = useParams();

  const [selectedSeats, setSelectedSeats] = useState([]);
  const [selectedTime, setSelectedTime] = useState(null);
  const [show, setShow] = useState(null);

  const navigate = useNavigate();

  const getShow = async () => {
    const show = dummyShowsData.find(show => show._id === id);



    if (show) {

      setShow({
        movie: show,
        dateTime: dummyDateTimeData
      })
    }

  }

  const handleSeatClick = (seatId) => {

    if (!selectedTime) {
      return toast("please select time first")
    }

    if (!selectedSeats.includes(seatId) && selectedSeats.length > 4) {
      return toast("you can only select 5 seats")
    }
    setSelectedSeats(prev => prev.includes(seatId) ? prev.filter(seat => seat !== seatId) : [...prev, seatId])
  }

  const renderSeats = (row, count) => {

    // CASE-1 → Normal rows (like A & B)
    if (count === 9) {
      return (
        <div key={row} className="flex flex-wrap justify-center gap-2 mt-2">
          {Array.from({ length: count }, (_, i) => {
            const seatId = `${row}${i + 1}`;
            return (
              <button
                key={seatId}
                onClick={() => handleSeatClick(seatId)}
                className={`h-8 w-8 rounded border border-primary/60 
              ${selectedSeats.includes(seatId) && "bg-primary text-white"}`}
              >
                {seatId}
              </button>
            );
          })}
        </div>
      );
    }

    // CASE-2 → 18–seat rows (split middle aisle)
    const half = count / 2;

    return (
      <div key={row} className="flex items-center gap-6 mt-2 justify-center">

        {/* LEFT SIDE */}
        <div className="flex gap-2">
          {Array.from({ length: half }, (_, i) => {
            const seatId = `${row}${i + 1}`;
            return (
              <button
                key={seatId}
                onClick={() => handleSeatClick(seatId)}
                className={`h-8 w-8 rounded border border-primary/60
              ${selectedSeats.includes(seatId) && "bg-primary text-white"}`}
              >
                {seatId}
              </button>
            );
          })}
        </div>

        {/* AISLE GAP */}
        <div className="w-6 sm:w-2 md:w-12" />


        {/* RIGHT SIDE */}
        <div className="flex gap-2">
          {Array.from({ length: half }, (_, i) => {
            const seatId = `${row}${i + 1 + half}`;
            return (
              <button
                key={seatId}
                onClick={() => handleSeatClick(seatId)}
                className={`h-7 w-7 text-xs sm:h-8 sm:w-8 sm:text-[4px] md:h-9 md:w-9 md:text-sm rounded border border-primary/60 flex items-center justify-center
                 ${selectedSeats.includes(seatId) && "bg-primary text-white"}
                  `}

              >
                {seatId}
              </button>
            );
          })}
        </div>
      </div>
    );
  };



  useEffect(() => {
    getShow();
  }, [])

  return show ? (
    <div className="flex flex-col md:flex-row px-6 md:px-16 lg:px-40 py-20 md:pt-50 max-sm:items-center ">

      {/* Available Timings */}
      <div className="w-full bg-primary/10 border border-primary/20 rounded-lg py-6 h-max md:sticky md:top-30 max-sm:w-50 max-sm:h-56 max-sm:mt-5   ">
        <p className="text-lg font-semibold px-6 text-center">Available Timings</p>

        <div className='mt-5 space-y-1'>
          {show.dateTime[date].map((item) => (

            <div key={item.item} onClick={() => setSelectedTime(item)}
              className={`flex items-center gap-2 px-6 py-2 w-max rounded-r-md cursor-pointer transition ${selectedTime?.time === item.time ? "bg-primary text-white " : "hover:bg-primary/20"}`}
            >
              <ClockIcon className="w-4 h-4" />
              <p className="text-sm">{isoTimeFormat(item.time)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* seats layout*/}
      <div className='relative flex flex-1 flex-col items-center max-md:mt-10 px-2 sm:px-6 md:px-12'>
        <BlurCircle top="-100px" left="-100px" />
        <BlurCircle bottom="0" right="0" />

        <h1 className='text-2xl font-semibold mb-4'>Select your seat </h1>

        <img className='max-sm:w-80' src={assets.screenImage} alt="screen" />

        <p className='text-gray-400 text-sm mb-6'>screen side</p>


        <div className="flex flex-col items-center mt-10 max-sm:mt-6 text-xs text-gray-300 ">
          {seatGroups.map((group, index) => (
            <div key={index} className="mb-8 max-sm:mb-2 w-full">

              <div className="flex flex-col gap-3 max-sm:gap-1 max-sm:w- items-center w-full">
                {group.map(row => renderSeats(row, seatConfig[row]))}
              </div>

            </div>
          ))}
        </div>
        <button 
      onClick={()=>{navigate('/my-bookings')}}
      className='flex items-center justify-center gap-1 mt-20 px-10 py-3 text-sm bg-primary hover:primary-dull transition rounded-full font-medium cursor-pointer actice:scale-95'>Proceed to Checkout <ArrowRight strokeWidth={3} className='w-4 h-4' /></button>
      </div>

      
    </div>

  ) : (
    <Loading />
  )
}

export default SeatLayout