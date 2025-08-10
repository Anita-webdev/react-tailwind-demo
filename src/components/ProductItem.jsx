export default function ProductItem({ product, onSelect }) {
  return (
    <div
      className="bg-white rounded-lg shadow p-4 hover:shadow-lg transition cursor-pointer"
      onClick={onSelect}
    >
      <h3 className="text-md font-semibold">{product.name}</h3>
      <p className="text-sm text-gray-600">Price: ${product.price.toFixed(2)}</p>

      {/* Button demonstrates stopping propagation (so click button won't bubble twice) */}
      <button
        className="mt-3 inline-block px-3 py-1 bg-blue-500 text-white text-sm rounded"
        onClick={(e) => { e.stopPropagation(); onSelect(); }}
      >
        Select
      </button>
    </div>
  )
}
