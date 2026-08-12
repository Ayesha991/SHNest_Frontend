import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useCart } from '../context/CartContext'

const Navbar = () => {
  const { cartCount } = useCart()
  const navigate = useNavigate()

  return (
    <>
      <div className="announce">Free shipping across Pakistan on orders over Rs. 5,000 · Handworked lawn &amp; linen</div>

      <motion.nav 
        className="nav"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <Link className="logo" to="/">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M12 2c-1.5 2-2 4-1 6 1.5-1 3-1 4 0-1 2-3 3-5 2.5C7.5 10 6 8.5 6 6.5 6 4 8 2 12 2Z"/><path d="M4 20c2-5 5-8 8-8s6 3 8 8"/><circle cx="12" cy="6" r="1"/></svg>
          <span className="logo-text">SH Nest</span>
        </Link>
        <div className="navlinks">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <div className="dropdown">
            <span className="dropbtn" style={{cursor: 'pointer'}}>Clothing ▾</span>
            <div className="dropdown-menu">
              <Link to="/shop?category=Unstitched">Unstitched</Link>
              <Link to="/shop?category=Stitched">Stitched</Link>
              <Link to="/shop?category=Bottoms">Bottoms</Link>
            </div>
          </div>
          <div className="dropdown">
            <Link to="/shop?category=Accessories" className="dropbtn">Accessories ▾</Link>
            <div className="dropdown-menu">
              <Link to="/shop?category=Accessories&subCategory=Bags">Bags</Link>
              <Link to="/shop?category=Accessories&subCategory=Hair">Hair</Link>
              <Link to="/shop?category=Accessories&subCategory=Jewelry">Jewelry</Link>
              <Link to="/shop?category=Accessories&subCategory=Makeup">Makeup</Link>
            </div>
          </div>
        </div>
        <div className="nav-right">
          <form 
            className="search" 
            onSubmit={(e) => {
              e.preventDefault()
              const val = e.target.search.value
              if (val) navigate(`/shop?search=${encodeURIComponent(val)}`)
            }}
          >
            <svg className="icon-btn" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" style={{width:'15px',height:'15px'}}><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
            <input name="search" placeholder="Search suits, fabric, colour…" />
          </form>
          <div className="icons">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link to="/cart" className="icon-btn relative flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M6 6h15l-1.5 9h-12z"/><path d="M6 6 4.5 3H2"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 min-w-4 h-4 px-1 rounded-full bg-[var(--plum-deep)] text-white text-[9px] flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.nav>
      <div className="stitch"></div>
    </>
  )
}

export default Navbar
