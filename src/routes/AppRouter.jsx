import { Route, Routes } from 'react-router-dom'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import HomePage from '../pages/HomePage'
import DoctorsPage from '../pages/DoctorsPage'
import DoctorPage from '../pages/DoctorPage'
import ServicesPage from '../pages/ServicesPage'
import BookingPage from '../pages/BookingPage'
import ReviewsPage from '../pages/ReviewsPage'
import AdminPage from '../pages/AdminPage'
import PrivateRoute from './PrivateRoute'
import AdminLoginPage from '../pages/AdminLoginPage'

function AppRouter() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/"         element={<HomePage />} />
          <Route path="/doctors"  element={<DoctorsPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/booking"  element={<BookingPage />} />
          <Route path="/reviews"  element={<ReviewsPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/doctors/:id" element={<DoctorPage />} />
          <Route path="/admin"    element={
            <PrivateRoute>
              <AdminPage />
            </PrivateRoute>
          } />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default AppRouter  