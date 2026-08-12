import { useState, useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useCart } from '../context/CartContext'
import { apiUrl } from '../lib/api'

const AccordionItem = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <div className='border-b border-[var(--line)] py-4'>
      <button 
        className='flex justify-between items-center w-full text-left font-sans text-[14.5px] font-semibold text-[var(--ink)]'
        onClick={() => setIsOpen(!isOpen)}
        style={{ cursor: 'pointer', background: 'transparent', border: 'none', padding: 0 }}
      >
        {title}
        <motion.span 
          animate={{ rotate: isOpen ? 180 : 0 }} 
          transition={{ duration: 0.3 }}
          className="text-lg leading-none"
        >
          ▾
        </motion.span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className='overflow-hidden'
          >
            <div className='pt-3 font-sans text-[13.5px] text-[var(--ink-soft)] leading-relaxed'>
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const ProductDetail = () => {
  const { productId } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(apiUrl(`/products/${productId}`))
        const result = await response.json()
        if (result.success) {
          setProduct(result.data)
        } else {
          setProduct(null)
        }
      } catch (error) {
        console.error('Failed to fetch product:', error)
        setProduct(null)
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [productId])

  if (loading) {
    return (
      <div className='min-h-screen flex flex-col'>
        <Navbar />
        <div className='max-w-3xl mx-auto px-4 py-16 text-center flex-1'>
          <p className='font-sans text-[13.5px] text-[var(--ink-soft)]'>Loading product details...</p>
        </div>
        <Footer />
      </div>
    )
  }

  if (!product) {
    return (
      <div className='min-h-screen flex flex-col'>
        <Navbar />
        <div className='max-w-3xl mx-auto px-4 py-16 text-center flex-1'>
          <p className='font-serif text-[24px] font-semibold text-[var(--plum-deep)]'>Product not found</p>
          <p className='font-sans text-[13.5px] text-[var(--ink-soft)] mt-2'>The item you opened no longer exists in the catalog.</p>
          <div className='mt-8 flex justify-center gap-3'>
            <Link
              to='/shop'
              className='btn solid'
            >
              Back to shop
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  const handleAddToCart = () => {
    addToCart(product)
    navigate('/cart')
  }

  const stagger = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  }

  return (
    <div className='min-h-screen flex flex-col'>
      <Navbar />

      <div className='flex-1 max-w-[1180px] mx-auto w-full px-[44px] py-[64px]'>
        <div className='grid gap-12 md:grid-cols-2 items-start'>
          <motion.div 
            className='overflow-hidden rounded-bl-[90px] rounded-tr-[90px] border border-[var(--line)] bg-white sticky top-24'
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.img 
              src={product.image} 
              alt={product.name} 
              className='w-full h-[560px] object-cover'
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6 }}
            />
          </motion.div>

          <motion.div 
            className='flex flex-col gap-5 mt-6'
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          >
            <motion.p variants={stagger} className='font-mono text-[11px] tracking-[0.25em] text-[var(--olive)] uppercase'>Product details</motion.p>
            <motion.h1 variants={stagger} className='font-serif text-[42px] font-semibold text-[var(--plum-deep)] leading-[1.1]'>{product.name}</motion.h1>
            <motion.p variants={stagger} className='font-sans text-[13.5px] text-[var(--ink-soft)]'>Category: {product.category}</motion.p>
            <motion.p variants={stagger} className='font-mono text-[22px] font-semibold text-[var(--ink)]'>Rs. {product.price.toLocaleString()}.00</motion.p>
            <motion.p variants={stagger} className='font-sans text-[15px] leading-7 text-[var(--ink-soft)]'>{product.description}</motion.p>

            <motion.div variants={stagger} className='flex flex-wrap gap-4 pt-4 pb-6 border-b border-[var(--line)]'>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type='button'
                onClick={handleAddToCart}
                className='btn solid'
              >
                Add to Cart
              </motion.button>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to='/cart'
                  className='btn ghost'
                  style={{display: 'inline-flex', alignItems: 'center'}}
                >
                  View Cart
                </Link>
              </motion.div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type='button'
                onClick={() => navigate('/shop')}
                className='btn ghost'
              >
                Back to Shop
              </motion.button>
            </motion.div>

            {/* Accordion Details */}
            <motion.div variants={stagger} className='mt-2'>
              <AccordionItem title="Materials & Care">
                <p>Crafted from premium, ethically sourced fabrics designed to last.</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>100% authentic materials tailored for comfort.</li>
                  <li>Hand-finished embroidery and delicate detailing.</li>
                  <li>Dry clean recommended for stitched items.</li>
                  <li>Wash light and dark colors separately.</li>
                </ul>
              </AccordionItem>
              
              <AccordionItem title="Shipping & Delivery">
                <p>We offer fast and reliable shipping across the country.</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>Free standard shipping on orders over Rs. 5,000.</li>
                  <li>Standard Delivery: 3-5 business days.</li>
                  <li>Express Delivery: 1-2 business days (available at checkout).</li>
                </ul>
              </AccordionItem>

              <AccordionItem title="Returns & Exchanges">
                <p>Wear it home, decide with confidence with our easy return policy.</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>7-day return and exchange window.</li>
                  <li>Items must be unused with all tags attached.</li>
                  <li>Unstitched fabrics cannot be returned once tailored.</li>
                </ul>
              </AccordionItem>
            </motion.div>

          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default ProductDetail