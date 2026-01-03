import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MyNavbar from './components/Navbar'
import Home from './pages/Home'
import Products from './pages/Products'
import Cart from './pages/Cart'

export default function App() {
  const [cart, setCart] = useState([])
  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch('http://localhost:5000/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error("Error fetching data:", err))
  }, [])

  const addToCart = (product) => {
    setCart([...cart, product])
    alert(`${product.name} added to cart!`)
  }

  return (
    <BrowserRouter>
      <MyNavbar cartCount={cart.length} />
      <Routes>
        <Route path="/" element={<Home addToCart={addToCart} products={products} />} />
        <Route path="/products" element={<Products addToCart={addToCart} products={products} />} />
        <Route path="/cart" element={<Cart cart={cart} />} />
      </Routes>
    </BrowserRouter>
  )
}
