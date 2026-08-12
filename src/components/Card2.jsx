import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

const Card2 = () => {
    const navigate = useNavigate()

    const container = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
    }

    const item = {
        hidden: { opacity: 0, scale: 0.9 },
        show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }
    }

    return (
        <>
            <div className="stitch mx"></div>
            <section className="section cat-band">
                <motion.div 
                    className="section-head"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="eyebrow">Find your fit</div>
                    <h2>Shop by Category</h2>
                </motion.div>
                <motion.div 
                    className="grid4cat"
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    <motion.div variants={item} whileHover={{ scale: 1.03 }} className="cat g1" onClick={() => navigate('/shop?category=Unstitched')} style={{cursor: 'pointer'}}><span>Unstitched Suits</span></motion.div>
                    <motion.div variants={item} whileHover={{ scale: 1.03 }} className="cat g3" onClick={() => navigate('/shop?category=Stitched')} style={{cursor: 'pointer'}}><span>Stitched Suits</span></motion.div>
                    <motion.div variants={item} whileHover={{ scale: 1.03 }} className="cat g2" onClick={() => navigate('/shop?category=Bottoms')} style={{cursor: 'pointer'}}><span>Bottoms</span></motion.div>
                    <motion.div variants={item} whileHover={{ scale: 1.03 }} className="cat g5" onClick={() => navigate('/shop?category=Accessories')} style={{cursor: 'pointer'}}><span>Accessories</span></motion.div>
                </motion.div>
            </section>
        </>
    )
}

export default Card2
