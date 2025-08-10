import ProductItem from './ProductItem'

export default function ProductList({ products, onSelect }) {
  return (
    <section>
      <h2 className="text-lg font-medium mb-4">Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map(product => (
          <ProductItem
            key={product.id}
            product={product}
            onSelect={() => onSelect(product)}
          />
        ))}
      </div>
    </section>
  )
}
