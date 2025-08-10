export default function Footer({ author }) {
  return (
    <footer className="bg-gray-200 text-gray-700 py-4 mt-8">
      <div className="container mx-auto px-4 text-center">
        <small>Made by {author} — React + Tailwind demo</small>
      </div>
    </footer>
  )
}
