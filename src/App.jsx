import React, { useState } from 'react'
import ProductList from './components/ProductList'
import DarkModeToggle from './components/DarkModeToggle'
import Cart from './components/Cart'
import './App.css'


const App = () => {
  // TODO: Implement state for dark mode toggle
    const [isDark,setIsDark] = useState(false)
    
  // TODO: Implement state for cart management
    const [cartItems,setCartItems] = useState([])
    const addToCart = (product) =>{
      setCartItems([...cartItems,product])
    }

  // TODO: Implement state for category filtering
    const [filter,setFilter] = useState("all")
    const addFilter = (event) =>{
      setFilter(event.target.value)
      console.log(filter)
    }

  return (
    <div className='App' data-theme ={ isDark ? "dark" :"light"}>
      <h1>🛒 Shopping App</h1>
      <p>
        Welcome! Your task is to implement filtering, cart management, and dark
        mode.
      </p>

      {/* TODO: Render DarkModeToggle and implement dark mode functionality */}
      <DarkModeToggle isDark ={isDark} handleToggle = {()=>{
        return setIsDark(!isDark)
      }} />

      {/* TODO: Implement category filter dropdown */}
      <label>Filter by Category: </label>
      <select name='filter' onChange={addFilter}>
        <option value="all">All</option>
        <option value="Fruits">Fruits</option>
        <option value="Dairy">Dairy</option>
      </select>

      <ProductList addToCart = {addToCart} filter = {filter}/>

      {/* TODO: Implement and render Cart component */}
      <Cart cartItems = {cartItems}/>
    </div>
  )
}

export default App
