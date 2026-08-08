import Shop from './pages/Shop'
import ProductDetail from './pages/ProductDetail'
import Footer from './components/Footer'
import ContactUs from './pages/ContactUs'
import Home from './pages/Home'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Cart from './pages/Cart'
import AdminDashboard from './pages/AdminDashboard'
import { Route, Routes } from 'react-router-dom'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import Navbar from './components/Navbar'
import { Toaster } from 'react-hot-toast'
import About from './pages/About'
import TermsOfService from './pages/TermsOfService'
import PrivacyPolicy from './pages/PrivacyPolicy'

export const App = () => {
  return (
    <>
      <Toaster position="bottom-right" reverseOrder={false} />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/contact" element={<ContactUs />} />

        {/* auth pages  */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* shop pages  */}
        <Route path="/product" element={<ProductDetail />} />
        <Route path="/product/:name" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/admin" element={<AdminDashboard />} />

        {/* footer pages */}
        <Route path="/about" element={<About />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfService />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />

        {/* not found  */}
        <Route path="*" element={<div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6"><h1 className="text-3xl font-bold text-white mb-2">404 - Page Not Found</h1><p className="text-zinc-400 text-sm">The atelier page you are looking for does not exist.</p></div>} />
      </Routes>
      <Footer />
    </>
  )
}
