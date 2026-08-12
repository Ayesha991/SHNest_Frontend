import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useCart } from '../context/CartContext'

const CartItem = ({ item, onIncrease, onDecrease, onRemove }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className='flex items-center overflow-hidden mb-4'
      style={{
        backgroundColor: 'var(--cream-alt)',
        border: '1px solid var(--plum-soft)',
        borderRadius: '0 30px 0 30px',
        minHeight: '90px'
      }}
    >
      {/* Product Image */}
      <div className='w-[100px] h-[110px] flex-shrink-0'>
        <img
          src={item.image || '/assets/img1.jpg'}
          alt={item.name}
          className='w-full h-full object-cover'
        />
      </div>

      {/* Product Info */}
      <div className='flex-1 px-5 py-3'>
        <p className='font-sans font-bold text-[14px] md:text-[15px] text-[var(--ink)]'>{item.name}</p>
        <p className='font-mono text-[13px] text-[var(--ink-soft)] mt-1'>RS {(item.price * item.quantity).toLocaleString()}</p>
        <p className='font-sans text-[12px] text-[var(--olive)] mt-1 font-semibold uppercase tracking-wider'>Qty {item.quantity}</p>
      </div>

      {/* Actions */}
      <div className='flex flex-col items-center justify-between h-[100px] py-2 pr-4 gap-2'>
        {/* Delete */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => onRemove(item._id)}
          className='text-[var(--plum-soft)] hover:text-[var(--plum-deep)] transition-colors cursor-pointer'
        >
          <svg xmlns="http://www.w3.org/2000/svg" className='w-5 h-5' fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </motion.button>

        {/* Quantity Controls */}
        <div className='flex flex-col items-center gap-1'>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            type='button'
            onClick={() => onIncrease(item._id)}
            className='text-[var(--olive-soft)] hover:text-[var(--olive)] transition-colors cursor-pointer'
          >
            <svg xmlns="http://www.w3.org/2000/svg" className='w-5 h-5' fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            type='button'
            onClick={() => onDecrease(item._id)}
            className='text-[var(--olive-soft)] hover:text-[var(--olive)] transition-colors cursor-pointer'
          >
            <svg xmlns="http://www.w3.org/2000/svg" className='w-5 h-5' fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

const Cart = ({ onCheckout }) => {
  const navigate = useNavigate()
  const { cartItems, increaseQuantity, decreaseQuantity, removeFromCart, clearCart } = useCart()

  const handleCheckout = () => {
    navigate('/checkout')
  }

  const handleClearCart = () => {
    if (window.confirm('Do you want to clear all items from the cart?')) {
      clearCart()
    }
  }

  const handleRemoveItem = (itemId) => {
    if (window.confirm('Do you want to remove this item from the cart?')) {
      removeFromCart(itemId)
    }
  }

  return (
    <div className='min-h-screen flex flex-col'>
      <Navbar />
      <div className='flex-1 max-w-[800px] mx-auto w-full px-[44px] py-[44px]'>
        {/* Clear Cart Button */}
        <div className='flex justify-between items-center mb-6'>
          <h1 className='font-serif text-[32px] font-semibold text-[var(--plum-deep)]'>Your Cart</h1>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type='button'
            onClick={handleClearCart}
            className='btn ghost'
            style={{padding: '6px 16px', fontSize: '12px'}}
          >
            Clear Cart
          </motion.button>
        </div>

        {/* Cart Items */}
        <motion.div layout>
          {cartItems.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className='text-center py-16'
            >
              <p className='font-serif text-[20px] text-[var(--ink-soft)]'>Your cart is empty</p>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className='inline-block mt-6'>
                <Link
                  to='/shop'
                  className='btn solid'
                >
                  Continue shopping
                </Link>
              </motion.div>
            </motion.div>
          ) : (
            <AnimatePresence mode="popLayout">
              {cartItems.map(item => (
                <CartItem
                  key={item._id}
                  item={item}
                  onIncrease={increaseQuantity}
                  onDecrease={decreaseQuantity}
                  onRemove={handleRemoveItem}
                />
              ))}
            </AnimatePresence>
          )}
        </motion.div>

        {/* Checkout Button */}
        <AnimatePresence>
          {cartItems.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className='flex justify-end mt-8 border-t border-[var(--line)] pt-8'
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type='button'
                onClick={handleCheckout}
                className='btn solid'
              >
                Check out
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <Footer />
    </div>
  )
}

export default Cart
