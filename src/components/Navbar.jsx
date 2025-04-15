import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-xl font-bold text-primary">
              Eye Specialist Hospital
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/" className="text-gray-700 hover:text-primary">Home</Link>
            <Link to="/about" className="text-gray-700 hover:text-primary">About</Link>
            <Link to="/treatments" className="text-gray-700 hover:text-primary">Treatments</Link>
            <Link to="/contact" className="text-gray-700 hover:text-primary">Contact</Link>
            <Link to="/book-appointment" className="btn-primary">Book Appointment</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;