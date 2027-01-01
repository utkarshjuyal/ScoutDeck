import { Link } from 'react-router-dom'
//Why use Link instead of <a>? Because we're using React Router. Link handles client-side navigation without unnecessarily reloading the page.

function Navbar() {
  return (
    <nav className="w-full px-6 py-4 flex items-center justify-between border-b">
      {/* Website Logo */}
      <div className="text-xl font-bold">
        ScoutDeck
      </div>

      {/* Navigation Links */}
      <div className="flex items-center gap-6">
        <Link to="/">Home</Link>
        <Link to="/leagues">Leagues</Link>
        <Link to="/players">Players</Link>
        <Link to="/compare">Compare</Link>
        <Link to="/scout">AI Scout</Link>
      </div>
    </nav>
  )
}

export default Navbar