import { Routes, Route, useLocation } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import MovieDetails from './pages/MovieDetails'
import Navbar from './components/Navbar'
import SeatLayout from './pages/SeatLayout'
import Favorite from './pages/Favorite'
import Mybookings from './pages/Mybookings'
import Movies from './pages/Movies'
import { Toaster } from 'react-hot-toast'
import Footer from './components/Footer'
import Layout from './pages/admin/Layout'
import AddShows from './pages/admin/Layout'
import ListShows from './pages/admin/Layout'
import ListBooking from './pages/admin/Layout'
import Dashboard from './pages/admin/Dashboard'



const App = () => {

  const isAdminRoute = useLocation().pathname.startsWith('/admin');

  return (
    <>
      <Toaster></Toaster>
      {!isAdminRoute && <Navbar />}
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/movies' element={<Movies />} />
        <Route path='/movies/:id' element={<MovieDetails />} />
        <Route path='/movies/:id/:date' element={<SeatLayout />} />
        <Route path='/my-bookings' element={<Mybookings />} />
        <Route path='/favorite' element={<Favorite />} />
        <Route path='/admin/*' element={<Layout />}>
        <Route index element={<Dashboard/>}/>
          <Route path='admin/add-shows' element={<AddShows />} />
          <Route path='admin/list-shows' element={<ListShows />} />
          <Route path='list-booking' element={<ListBooking />} />

        </Route>

      </Routes>
      {!isAdminRoute && <Footer />}
    </>
  )
}

export default App;
