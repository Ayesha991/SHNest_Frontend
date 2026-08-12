import { BrowserRouter as Router, Navigate, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import USP from './components/USP'
import Card1 from './components/Card1'
import Card2 from './components/Card2'
import Story from './components/Story'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import ProductDetail from './pages/ProductDetail'
import Shop from './pages/Shop'
import About from './pages/About'
import { CartProvider } from './context/CartContext'

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <USP />
      <Card1 />
      <Card2 />
      <Story />
      <Newsletter />
      <Footer />
    </>
  )
}

function App() {
  return (
    <CartProvider>
      <Router>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/checkout' element={<Checkout />} />
          <Route path='/shop' element={<Shop />} />
          <Route path='/product/:productId' element={<ProductDetail />} />
          <Route path='/about' element={<About />} />
          <Route path='*' element={<Navigate to='/' replace />} />
        </Routes>
      </Router>
    </CartProvider>
  )
}

export default App
