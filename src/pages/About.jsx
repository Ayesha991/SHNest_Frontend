import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const About = () => {
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  }

  return (
    <div className='min-h-screen flex flex-col'>
      <Navbar />
      
      <div className='flex-1 max-w-[1180px] mx-auto w-full px-[44px] py-[64px]'>
        <motion.div 
          className='text-center max-w-3xl mx-auto mb-16'
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.p variants={item} className='font-mono text-[11px] tracking-[0.25em] text-[var(--olive)] uppercase mb-4'>Our Story</motion.p>
          <motion.h1 variants={item} className='font-serif text-[48px] font-semibold text-[var(--plum-deep)] leading-[1.1] mb-6'>
            Woven by hand, rooted in craft.
          </motion.h1>
          <motion.p variants={item} className='font-sans text-[16px] text-[var(--ink-soft)] leading-relaxed mb-6'>
            SH Nest began with a simple belief: that luxury should be felt in the weight of the fabric and the precision of the stitch. Born from a desire to preserve traditional artisanal techniques, we set out to create a sanctuary of style that feels both timeless and deeply personal.
          </motion.p>
          <motion.p variants={item} className='font-sans text-[16px] text-[var(--ink-soft)] leading-relaxed'>
            From our hand-finished lawns to our intricate luxury ensembles, every piece in our collection is a testament to the artisans who pour their heritage into every thread. We don't just make clothes; we craft stories you can wear.
          </motion.p>
        </motion.div>

        <motion.div 
          className='grid md:grid-cols-2 gap-12 items-center my-16'
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className='overflow-hidden rounded-bl-[90px] rounded-tr-[90px] border border-[var(--line)] aspect-square'>
            <img src="/assets/hero.png" alt="Artisan Craft" className='w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700' />
          </div>
          <div className='flex flex-col gap-6 p-4'>
            <h2 className='font-serif text-[32px] font-semibold text-[var(--plum)]'>The Artisan's Touch</h2>
            <p className='font-sans text-[15px] leading-7 text-[var(--ink-soft)]'>
              We partner directly with small ateliers across the country, ensuring that the legacy of handworked embroidery continues to thrive. Each season, we curate a collection that blends contemporary silhouettes with ancestral craftsmanship.
            </p>
            <div className='grid grid-cols-2 gap-6 mt-4'>
              <div>
                <span className='block font-serif text-[32px] text-[var(--gold)] mb-1'>100%</span>
                <span className='font-sans text-[12px] tracking-wider text-[var(--ink-soft)] uppercase'>Ethically Sourced</span>
              </div>
              <div>
                <span className='block font-serif text-[32px] text-[var(--gold)] mb-1'>12+</span>
                <span className='font-sans text-[12px] tracking-wider text-[var(--ink-soft)] uppercase'>Artisan Families</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  )
}

export default About
