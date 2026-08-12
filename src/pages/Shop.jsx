import { useEffect, useState, useRef } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { apiUrl } from '../lib/api'

const ProductCard = ({ product }) => {
  const navigate = useNavigate()
  return (
    <motion.div 
      className='flex flex-col'
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4 }}
      layout
    >
      <div
        className='w-full aspect-[3/4] overflow-hidden rounded-xl cursor-pointer'
        onClick={() => navigate(`/product/${product._id}`)}
      >
        <motion.img
          src={product.image}
          alt={product.name}
          className='w-full h-full object-cover'
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
        />
      </div>

      <p className='font-sans text-[13px] font-bold text-[var(--ink)] mt-3'>{product.name}</p>
      <p className='font-mono text-[12px] text-[var(--ink-soft)] mb-3'>Rs. {product.price.toLocaleString()}.00</p>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => navigate(`/product/${product._id}`)}
        className='btn solid w-full'
        style={{padding: '8px', fontSize: '12px'}}
      >
        View Product
      </motion.button>
    </motion.div>
  )
}

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [visibleCount, setVisibleCount] = useState(8)
  const [showFilter, setShowFilter] = useState(false)
  
  const minPriceRef = useRef(null)
  const maxPriceRef = useRef(null)

  const activeCategory = searchParams.get('category')
  const activeSubCategory = searchParams.get('subCategory')
  const activeSearch = searchParams.get('search')
  const activeMinPrice = searchParams.get('minPrice')
  const activeMaxPrice = searchParams.get('maxPrice')

  const fetchProducts = async () => {
    setLoading(true)
    try {
      let url = apiUrl('/products?')
      if (activeCategory) url += `category=${encodeURIComponent(activeCategory)}&`
      if (activeSubCategory) url += `subCategory=${encodeURIComponent(activeSubCategory)}&`
      if (activeSearch) url += `search=${encodeURIComponent(activeSearch)}&`
      if (activeMinPrice) url += `minPrice=${activeMinPrice}&`
      if (activeMaxPrice) url += `maxPrice=${activeMaxPrice}&`
      
      const response = await fetch(url)
      const result = await response.json()
      if (result.success) {
        setProducts(result.data)
      }
    } catch (error) {
      console.error('Failed to fetch products', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
    setVisibleCount(8)
  }, [activeCategory, activeSubCategory, activeSearch, activeMinPrice, activeMaxPrice])

  const handleApplyFilter = () => {
    const min = minPriceRef.current.value
    const max = maxPriceRef.current.value
    
    const params = new URLSearchParams(searchParams)
    if (min) params.set('minPrice', min)
    else params.delete('minPrice')
    
    if (max) params.set('maxPrice', max)
    else params.delete('maxPrice')
    
    setSearchParams(params)
  }

  const visibleProducts = products.slice(0, visibleCount)

  return (
    <div className='min-h-screen flex flex-col'>
      <Navbar />

      <div className='flex-1 max-w-[1180px] mx-auto w-full px-[44px] py-[64px]'>

        <div className='flex items-center justify-between mb-8'>
          <h1 className='font-serif text-[28px] text-[var(--plum-deep)]'>
            {activeSearch ? `Search Results for "${activeSearch}"` : (activeSubCategory || activeCategory || 'All Products')}
          </h1>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type='button'
            onClick={() => setShowFilter(!showFilter)}
            className='btn solid'
            style={{padding: '8px 24px'}}
          >
            Filter
          </motion.button>
        </div>

        <AnimatePresence>
          {showFilter && (
            <motion.div 
              initial={{ height: 0, opacity: 0, marginBottom: 0 }}
              animate={{ height: 'auto', opacity: 1, marginBottom: 32 }}
              exit={{ height: 0, opacity: 0, marginBottom: 0 }}
              className='overflow-hidden'
            >
              <div className='p-6 border border-[var(--line)] rounded-xl bg-white'>
                <p className='font-sans text-[13.5px] font-bold text-[var(--ink)] mb-3'>Price Range</p>
                <div className='flex gap-3 items-center'>
                  <input
                    ref={minPriceRef}
                    type='number'
                    placeholder='Min'
                    defaultValue={activeMinPrice || ''}
                    className='border border-[var(--line)] rounded-xl px-3 py-2 text-[13px] w-24 outline-none font-sans text-[var(--ink)]'
                  />
                  <span className='text-[var(--ink-soft)]'>—</span>
                  <input
                    ref={maxPriceRef}
                    type='number'
                    placeholder='Max'
                    defaultValue={activeMaxPrice || ''}
                    className='border border-[var(--line)] rounded-xl px-3 py-2 text-[13px] w-24 outline-none font-sans text-[var(--ink)]'
                  />
                  <button
                    type='button'
                    onClick={handleApplyFilter}
                    className='btn solid'
                    style={{padding: '6px 20px'}}
                  >
                    Apply
                  </button>
                  
                  {(activeMinPrice || activeMaxPrice) && (
                     <button
                       type='button'
                       onClick={() => {
                         minPriceRef.current.value = ''
                         maxPriceRef.current.value = ''
                         handleApplyFilter()
                       }}
                       className='btn ghost ml-2'
                       style={{padding: '6px 20px'}}
                     >
                       Clear
                     </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {loading ? (
          <div className='flex justify-center py-20'>
            <div className='font-sans text-[var(--ink-soft)]'>Loading products...</div>
          </div>
        ) : products.length === 0 ? (
          <div className='flex justify-center py-20'>
            <div className='font-sans text-[var(--ink-soft)]'>No products found matching your criteria.</div>
          </div>
        ) : (
          <motion.div layout className='grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12'>
            <AnimatePresence mode="popLayout">
              {visibleProducts.map(product => (
                <ProductCard
                  key={product._id}
                  product={product}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {visibleCount < products.length && !loading && (
          <motion.div 
            className='flex justify-center mt-12'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type='button'
              onClick={() => setVisibleCount(prev => prev + 8)}
              className='btn ghost'
            >
              Show More
            </motion.button>
          </motion.div>
        )}
      </div>

      <Footer />
    </div>
  )
}

export default Shop
