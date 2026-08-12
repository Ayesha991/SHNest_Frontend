import { motion } from 'framer-motion'

const Story = () => {
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
  }

  const textItem = {
    hidden: { opacity: 0, x: -30 },
    show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  }

  return (
    <section className="section">
      <div className="story">
        <motion.div
          className="story-copy"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div className="eyebrow" variants={textItem}>Our Story</motion.div>
          <motion.h2 variants={textItem}>Every piece starts<br />with a single thread.</motion.h2>
          <motion.p variants={textItem}>SH Nest works with small ateliers across Pakistan to hand-finish every embroidered panel — the same techniques passed down through generations, cut for the way you actually get dressed.</motion.p>
          <motion.p variants={textItem}>No two embroidered runs are identical, and we like it that way.</motion.p>
          <motion.div className="story-stats" variants={textItem}>
            <div><b>12+</b><span>Artisan Partners</span></div>
            <div><b>4</b><span>Seasonal Drops / Yr</span></div>
            <div><b>100%</b><span>Hand-Finished Work</span></div>
          </motion.div>
        </motion.div>
        <motion.div
          className="story-img"
          initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <img
            src="/assets/backgroundless.png"
            alt="Crafting Story"
            style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'relative', zIndex: 1, borderRadius: '0 120px 0 120px' }}
          />
        </motion.div>
      </div>
    </section>
  )
}
export default Story
