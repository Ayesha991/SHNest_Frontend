import { motion } from 'framer-motion'

const USP = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50, damping: 15 } }
  }

  return (
    <motion.div 
      className="usp"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
    >
      <motion.div className="usp-item" variants={item}><div className="ic">✦</div><h4>Handworked Embroidery</h4><p>Every motif finished by hand, not machine.</p></motion.div>
      <motion.div className="usp-item" variants={item}><div className="ic">◍</div><h4>Pure Lawn &amp; Linen</h4><p>Breathable fabric, sourced for comfort.</p></motion.div>
      <motion.div className="usp-item" variants={item}><div className="ic">⟐</div><h4>Stitched or Unstitched</h4><p>Ready-to-wear, or cut to your measure.</p></motion.div>
      <motion.div className="usp-item" variants={item}><div className="ic">↺</div><h4>Easy 7-Day Returns</h4><p>Wear it home, decide with confidence.</p></motion.div>
    </motion.div>
  )
}

export default USP
