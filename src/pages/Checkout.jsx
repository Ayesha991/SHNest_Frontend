import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useCart } from '../context/CartContext'
import { apiUrl, authHeaders, getAuthToken } from '../lib/api'

const OrderSummaryItem = ({ item, onIncrease, onDecrease, onRemove }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className='flex items-center rounded-xl overflow-hidden mb-3 border border-[var(--line)] bg-white'
      style={{ minHeight: '72px' }}
    >
      <div className='w-[80px] h-[80px] flex-shrink-0'>
        <img
          src={item.image || '/assets/img1.jpg'}
          alt={item.name}
          className='w-full h-full object-cover'
        />
      </div>
      <div className='flex-1 px-4 py-2'>
        <p className='font-sans font-bold text-[13px] text-[var(--ink)]'>{item.name}</p>
        <p className='font-mono text-[12px] text-[var(--ink-soft)] mt-1'>RS {(item.price * item.quantity).toLocaleString()}</p>
        <p className='font-sans text-[11px] text-[var(--olive)] mt-1 font-semibold uppercase tracking-wider'>Qty {item.quantity}</p>
      </div>
      <div className='flex flex-col items-center justify-between h-[80px] py-2 pr-4 gap-1'>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          type='button'
          onClick={() => {
            if (window.confirm('Do you want to remove this item from the order summary?')) {
              onRemove(item._id)
            }
          }}
          className='text-[var(--plum-soft)] hover:text-[var(--plum-deep)] transition-colors'
        >
          <svg xmlns='http://www.w3.org/2000/svg' className='w-4 h-4' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16' />
          </svg>
        </motion.button>
        <div className='flex gap-1'>
          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} type='button' onClick={() => onIncrease(item._id)} className='text-[var(--olive-soft)] hover:text-[var(--olive)]'>
            <svg xmlns='http://www.w3.org/2000/svg' className='w-4 h-4' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z' />
            </svg>
          </motion.button>
          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} type='button' onClick={() => onDecrease(item._id)} className='text-[var(--olive-soft)] hover:text-[var(--olive)]'>
            <svg xmlns='http://www.w3.org/2000/svg' className='w-4 h-4' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z' />
            </svg>
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

const Checkout = ({ onPlaceOrder }) => {
  const navigate = useNavigate()
  const { cartItems, increaseQuantity, decreaseQuantity, removeFromCart, clearCart } = useCart()
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [cardDetails, setCardDetails] = useState({
    name: '',
    number: '',
    expiry: '',
    address: '',
  })

  const productTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  const handleOrder = async () => {
    if (cartItems.length === 0) {
      window.alert('Your cart is empty.')
      return
    }

    if (!window.confirm('Do you want to place this order now?')) {
      return
    }

    if (!cardDetails.address) {
      alert('Please enter your shipping address.')
      return
    }

    if (paymentMethod === 'card') {
      if (!cardDetails.name || !cardDetails.number || !cardDetails.expiry) {
        alert('Please fill in all card details.')
        return
      }
    }

    alert('Your order has been successfully placed!')
    clearCart()
    if (onPlaceOrder) onPlaceOrder()
    navigate('/')
  }

  return (
    <div className='min-h-screen flex flex-col'>
      <Navbar />

      <div className='flex-1 max-w-[1100px] mx-auto w-full px-[44px] py-[64px] flex gap-12 flex-col md:flex-row'>
        <motion.div 
          className='flex-1'
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className='font-serif text-[24px] font-semibold text-[var(--plum-deep)] mb-6'>Payment method</h2>

          <div className='rounded-xl p-8 bg-[var(--plum-deep)]'>
            <label className='flex items-center gap-3 cursor-pointer mb-5' onClick={() => setPaymentMethod('cod')}>
              <div
                className='w-5 h-5 border-2 border-[var(--olive)] rounded-md flex items-center justify-center flex-shrink-0 bg-white'
              >
                {paymentMethod === 'cod' && (
                  <motion.div layoutId="check" className='w-3 h-3 bg-[var(--olive)] rounded-md'></motion.div>
                )}
              </div>
              <span className='font-sans text-white text-[14px] font-semibold tracking-wide'>Cash on delivery</span>
            </label>

            <label className='flex items-center gap-3 cursor-pointer mb-6' onClick={() => setPaymentMethod('card')}>
              <div
                className='w-5 h-5 border-2 border-[var(--olive)] rounded-md flex items-center justify-center flex-shrink-0 bg-white'
              >
                {paymentMethod === 'card' && (
                  <motion.div layoutId="check" className='w-3 h-3 bg-[var(--olive)] rounded-md'></motion.div>
                )}
              </div>
              <span className='font-sans text-white text-[14px] font-semibold tracking-wide'>Card Payment</span>
            </label>

            <AnimatePresence>
              {paymentMethod === 'card' && (
                <motion.div 
                  className='flex flex-col gap-4 mt-2 overflow-hidden'
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div>
                    <p className='font-sans text-[var(--cream)] text-[12px] mb-1 font-semibold uppercase tracking-wider'>Name on card</p>
                    <div className='flex items-center bg-white rounded-xl px-3 py-2'>
                      <input
                        type='text'
                        value={cardDetails.name}
                        onChange={e => setCardDetails({ ...cardDetails, name: e.target.value })}
                        className='flex-1 outline-none text-[13px] font-sans text-[var(--ink)]'
                        placeholder='Name on card'
                      />
                    </div>
                  </div>

                  <div>
                    <p className='font-sans text-[var(--cream)] text-[12px] mb-1 font-semibold uppercase tracking-wider'>Card number:</p>
                    <div className='flex items-center bg-white rounded-xl px-3 py-2'>
                      <input
                        type='text'
                        value={cardDetails.number}
                        onChange={e => setCardDetails({ ...cardDetails, number: e.target.value })}
                        className='flex-1 outline-none text-[13px] font-sans text-[var(--ink)]'
                        placeholder='Card number'
                      />
                    </div>
                  </div>

                  <div>
                    <p className='font-sans text-[var(--cream)] text-[12px] mb-1 font-semibold uppercase tracking-wider'>Expiry date:</p>
                    <div className='flex items-center bg-white rounded-xl px-3 py-2'>
                      <input
                        type='text'
                        value={cardDetails.expiry}
                        onChange={e => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                        className='flex-1 outline-none text-[13px] font-sans text-[var(--ink)]'
                        placeholder='MM / YY'
                      />
                    </div>
                  </div>

                  </motion.div>
              )}
            </AnimatePresence>

            <div className='mt-6'>
              <p className='font-sans text-[var(--cream)] text-[12px] mb-1 font-semibold uppercase tracking-wider'>Shipping address:</p>
              <textarea
                value={cardDetails.address}
                onChange={e => setCardDetails({ ...cardDetails, address: e.target.value })}
                className='w-full min-h-[100px] outline-none text-[13px] font-sans text-[var(--ink)] bg-white rounded-xl px-3 py-2 resize-y'
                placeholder='Enter delivery address'
              />
            </div>
          </div>
        </motion.div>

        <motion.div 
          className='w-full md:w-[400px]'
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className='font-serif text-[24px] font-semibold text-[var(--plum-deep)] mb-6'>Order Summary</h2>

          <motion.div layout>
            {cartItems.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className='rounded-xl border border-dashed border-[var(--line)] p-8 text-center text-[var(--ink-soft)] bg-white'
              >
                Your cart is empty.
                <div className='mt-6'>
                  <Link
                    to='/shop'
                    className='btn solid inline-flex'
                  >
                    Browse products
                  </Link>
                </div>
              </motion.div>
            ) : (
              <AnimatePresence mode="popLayout">
                {cartItems.map(item => (
                  <OrderSummaryItem
                    key={item._id}
                    item={item}
                    onIncrease={increaseQuantity}
                    onDecrease={decreaseQuantity}
                    onRemove={removeFromCart}
                  />
                ))}
              </AnimatePresence>
            )}
          </motion.div>

          <AnimatePresence>
            {cartItems.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className='mt-6 border-t border-[var(--line)] pt-4'
              >
                <div className='flex justify-between font-sans text-[14px] text-[var(--ink-soft)] mb-2'>
                  <span>Product total</span>
                  <span className='font-mono'>Rs {productTotal.toLocaleString()}.00</span>
                </div>
                <div className='flex justify-between font-sans text-[16px] font-bold text-[var(--ink)]'>
                  <span>Total</span>
                  <span className='font-mono'>Rs {productTotal.toLocaleString()}.00</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {cartItems.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className='flex justify-end mt-8'
              >
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type='button'
                  onClick={handleOrder}
                  className='btn solid w-full'
                >
                  Place Order
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
      <Footer />
    </div>
  )
}

export default Checkout