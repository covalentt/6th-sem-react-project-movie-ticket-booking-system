import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar.jsx'
import Footer from './components/Footer/Footer.jsx'
import Home from './pages/Home/Home.jsx'
import MovieDetails from './pages/MovieDetails/MovieDetails.jsx'
import SeatSelection from './pages/SeatSelection/SeatSelection.jsx'
import BookingSummary from './pages/BookingSummary/BookingSummary.jsx'
import MyBookings from './pages/MyBookings/MyBookings.jsx'
import NotFound from './pages/NotFound/NotFound.jsx'
import Login from './pages/Login/Login.jsx'
import Signup from './pages/Signup/Signup.jsx'
import About from './pages/About/About.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'

function App() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(255,122,89,0.18),transparent_32%),linear-gradient(180deg,#08111f_0%,#0d1728_48%,#111827_100%)] text-slate-100">
      <Navbar />
      <main className="overflow-x-hidden pt-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/seats/:id" element={<SeatSelection />} />
            <Route path="/summary" element={<BookingSummary />} />
            <Route path="/bookings" element={<MyBookings />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
