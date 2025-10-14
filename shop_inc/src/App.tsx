import {Route, Routes} from "react-router"
import './App.css'
import {Header} from './Header.tsx'
import { BestSellers } from './BestSellers.tsx'
import { Product } from "./Product.tsx"
import { Basket } from "./Basket.tsx"
import { useState } from "react";


function App() {
  const [cartIds, setCartIds] = useState<number[]>([]);


  return (
    <div className = "appContainer">
      <Header />
      <Routes>
        <Route path="/" element = {<BestSellers/>} />
        <Route path = "/product/:id" element={<Product/>} />
        <Route path="/basket" element={<Basket cartIds={cartIds} />} />
      </Routes>

      
    </div>
   
  )
}

export default App