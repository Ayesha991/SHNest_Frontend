import { createContext, useContext, useEffect, useState } from 'react'

const CART_STORAGE_KEY = 'shnest-cart-items'

const CartContext = createContext(null)

const readStoredCart = () => {
  try {
    const storedValue = localStorage.getItem(CART_STORAGE_KEY)
    return storedValue ? JSON.parse(storedValue) : []
  } catch {
    return []
  }
}

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(readStoredCart)

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems))
  }, [cartItems])

  const addToCart = (product, quantity = 1) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item._id === product._id)

      if (existingItem) {
        return prevItems.map(item => (
          item._id === product._id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        ))
      }

      return [...prevItems, { 
        _id: product._id,
        name: product.name,
        price: Number(product.price),
        quantity: quantity,
        image: product.image,
        category: product.category,
        description: product.description 
      }]
    })
  }

  const increaseQuantity = (productId) => {
    setCartItems(prevItems => prevItems.map(item => (
      item._id === productId
        ? { ...item, quantity: item.quantity + 1 }
        : item
    )))
  }

  const decreaseQuantity = (productId) => {
    setCartItems(prevItems => prevItems
      .map(item => (
        item._id === productId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      ))
      .filter(item => item.quantity > 0))
  }

  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item._id !== productId))
  }

  const clearCart = () => {
    setCartItems([])
  }

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart,
        refreshCart: () => {}, // No-op now since we rely purely on state and local storage
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext)

  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }

  return context
}