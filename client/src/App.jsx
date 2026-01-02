import { Routes, Route, useLocation } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import MovieDetails from './pages/MovieDetails'
import Navbar from './components/Navbar'
import SeatLayout from './pages/SeatLayout'
import Favorite from './pages/Favorite'
import MyBookings from './pages/Mybookings'
import Movies from './pages/Movies'
import { Toaster } from 'react-hot-toast'
import Footer from './components/Footer'



const App =()=> {

  const isAdminRoute = useLocation().pathname.startsWith('/admin');

  return (
    <>
    <Toaster></Toaster>
      {!isAdminRoute && <Navbar /> }
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/movies' element={<Movies />} />
        <Route path='/movies/:id' element={<MovieDetails />} />
        <Route path='/movies/:id/:date' element={<SeatLayout/>} />
        <Route path='/my-bookings' element={<MyBookings/>} />
        <Route path='/favorite' element={<Favorite/>} />


      </Routes>
      {!isAdminRoute && <Footer /> }
    </>
  )
}

export default App;
