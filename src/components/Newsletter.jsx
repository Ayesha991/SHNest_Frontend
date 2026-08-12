import { motion } from 'framer-motion'

const Newsletter = () => {
  return (
    <section className="section" style={{paddingTop:0}}>
      <motion.div 
        className="newsletter"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div>
          <h3>Join the nest</h3>
          <p>New drops, restocks and early access — straight to your inbox.</p>
        </div>
        <form onSubmit={(e) => e.preventDefault()}>
          <input placeholder="Your email address" />
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>Subscribe</motion.button>
        </form>
      </motion.div>
    </section>
  )
}
export default Newsletter
