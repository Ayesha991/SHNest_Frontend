import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { apiUrl } from '../lib/api'

const Card1 = () => {
    const navigate = useNavigate()
    const [featured, setFeatured] = useState([])

    useEffect(() => {
        const fetchFeatured = async () => {
            try {
                const response = await fetch(apiUrl('/products'))
                const result = await response.json()
                if (result.success) {
                    // Shuffle array to get random "newly added" diverse products
                    const shuffled = result.data.sort(() => 0.5 - Math.random())
                    setFeatured(shuffled.slice(0, 4))
                }
            } catch (error) {
                console.error("Failed to fetch featured products", error)
            }
        }
        fetchFeatured()
    }, [])

    const container = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
    }

    const item = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
    }

    return (
        <section className="section" id="new">
            <motion.div 
                className="section-head"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6 }}
            >
                <div className="eyebrow">This week's edit</div>
                <h2>Newly Added</h2>
                <p>Fresh off the loom — the latest pieces in the nest.</p>
            </motion.div>
            
            <motion.div 
                className="grid4"
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1 }}
            >
                {featured.length > 0 ? featured.map((product, index) => {
                    return (
                        <motion.div 
                            key={product._id} 
                            className="card" 
                            onClick={() => navigate(`/product/${product._id}`)} 
                            style={{cursor: 'pointer'}}
                            variants={item}
                            whileHover={{ y: -8, transition: { duration: 0.3 } }}
                        >
                            <div className="frame">
                                <img src={product.image} alt={product.name} className="fill" style={{objectFit: 'cover', width: '100%', height: '100%'}} />
                                <div className="corner"></div>
                            </div>
                            <div className="tagline">{product.category || 'Unstitched'}</div>
                            <div className="name">{product.name}</div>
                            <div className="price">Rs. {product.price.toLocaleString()}.00</div>
                        </motion.div>
                    )
                }) : (
                    <div className="col-span-4 text-center py-10 font-sans text-[var(--ink-soft)]">
                        Loading new arrivals...
                    </div>
                )}
            </motion.div>
            <motion.div 
                className="section-cta"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
            >
                <button className="btn ghost" onClick={() => navigate('/shop')}>Show All</button>
            </motion.div>
        </section>
    )
}

export default Card1
