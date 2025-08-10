export default function Header({ selected }) {
  return (
    <header className="bg-blue-600 text-white py-4 shadow">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <h1 className="text-xl font-semibold">My Shop</h1>
        <div className="text-sm">
          {selected ? (
            <span>Selected: <strong>{selected.name}</strong></span>
          ) : (
            <span>No item selected</span>
          )}
        </div>
      </div>
    </header>
  )
}
