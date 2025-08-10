import { useState } from 'react'
import Header from './components/Header'
import ProductList from './components/ProductList'
import Footer from './components/Footer'

export default function App() {
  const [products] = useState([
    { id: 1, name: 'Apple', price: 0.99 },
    { id: 2, name: 'Banana', price: 0.79 },
    { id: 3, name: 'Cherry', price: 1.29 },
    { id: 4, name: 'Date', price: 1.49 }
  ])

  const [selectedProduct, setSelectedProduct] = useState(null)

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Header selected={selectedProduct} />
      <main className="container mx-auto p-4 flex-grow">
        <ProductList products={products} onSelect={setSelectedProduct} />
      </main>
      <Footer author="Anita Mahato" />
    </div>
  )
}
