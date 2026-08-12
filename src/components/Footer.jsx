import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const Footer = () => {
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } }
  }
  
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  }

  return (
    <footer>
      <motion.div 
        className="foot-grid"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.div variants={item}>
          <div className="foot-logo">SH Nest</div>
          <p>Stitched and unstitched clothes, hand-finished in small batches across Pakistan.</p>
        </motion.div>
        <motion.div className="foot-col" variants={item}>
          <h5>Customer Care</h5>
          <Link to="/">Policies</Link>
          <Link to="/">FAQ's</Link>
          <Link to="/">Contact Us</Link>
        </motion.div>
        <motion.div className="foot-col" variants={item}>
          <h5>Information</h5>
          <Link to="/">About Us</Link>
          <Link to="/">Help</Link>
          <Link to="/">Size Guide</Link>
        </motion.div>
        <motion.div className="foot-col" variants={item}>
          <h5>Shop</h5>
          <Link to="/shop?category=unstitched">Unstitched Suits</Link>
          <Link to="/shop?category=stitched">Stitched Suits</Link>
          <Link to="/shop?category=bottoms">Bottoms</Link>
          <Link to="/shop?category=accessories">Accessories</Link>
        </motion.div>
      </motion.div>
      <motion.div 
        className="foot-bottom"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        <span>© 2026 SH NEST</span>
        <span>MADE IN PAKISTAN</span>
      </motion.div>
    </footer>
  )
}

export default Footer
