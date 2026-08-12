import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

const Hero = () => {
  const navigate = useNavigate()

  const stagger = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  }

  return (
    <section className="hero">
      <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.15 } } }}>
        <motion.div className="eyebrow" variants={stagger}>Woven by hand · Worn every day</motion.div>
        <motion.h1 variants={stagger}>Stitched &amp; unstitched<br/><span>clothes, rooted in craft.</span></motion.h1>
        <motion.p variants={stagger}>A nest of hand-finished lawn, linen and embroidery — sourced for everyday elegance and made to last more than one season.</motion.p>
        <motion.div className="hero-btns" variants={stagger}>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="btn solid" onClick={() => navigate('/shop')}>Shop the Collection</motion.button>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="btn ghost" onClick={() => navigate('/about')}>Our Story</motion.button>
        </motion.div>
      </motion.div>

      <motion.div 
        className="hero-frame"
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="hero-img">
          <div className="cap"><small>Autumn Edit · 01</small>Threaded in tradition</div>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
