import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Product from './pages/Product'
import Contact from './pages/Contact'
import LoginPage from './admin/LoginPage'
import PrivateRoute from './admin/PrivateRoute'
import AdminApp from './admin/AdminApp'

export default function App() {
  return (
    <Routes>
      {/* Admin routes - no Header/Footer */}
      <Route path="/admin/login" element={<LoginPage />} />
      <Route path="/admin/*" element={
        <PrivateRoute>
          <AdminApp />
        </PrivateRoute>
      } />

      {/* Public routes - must be last as a catch-all */}
      <Route path="/" element={
        <div className="min-h-screen flex flex-col bg-cream">
          <Header />
          <main className="flex-grow">
            <Home />
          </main>
          <Footer />
        </div>
      } />
      <Route path="/shop" element={
        <div className="min-h-screen flex flex-col bg-cream">
          <Header />
          <main className="flex-grow">
            <Shop />
          </main>
          <Footer />
        </div>
      } />
      <Route path="/product/:id" element={
        <div className="min-h-screen flex flex-col bg-cream">
          <Header />
          <main className="flex-grow">
            <Product />
          </main>
          <Footer />
        </div>
      } />
      <Route path="/contact" element={
        <div className="min-h-screen flex flex-col bg-cream">
          <Header />
          <main className="flex-grow">
            <Contact />
          </main>
          <Footer />
        </div>
      } />
    </Routes>
  )
}
