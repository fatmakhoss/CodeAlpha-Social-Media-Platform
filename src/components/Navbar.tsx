import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Home, User, LogOut, Users } from 'lucide-react';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-xl font-bold text-blue-600">CodeAlpha</Link>
          <div className="flex items-center gap-4">
            <Link to="/feed" className="p-2 text-gray-600 hover:text-blue-600 transition-colors rounded-full hover:bg-blue-50">
              <Home size={22} />
            </Link>
            <Link to="/users" className="p-2 text-gray-600 hover:text-blue-600 transition-colors rounded-full hover:bg-blue-50">
              <Users size={22} />
            </Link>
            <Link to={`/profile/${user._id}`} className="p-2 text-gray-600 hover:text-blue-600 transition-colors rounded-full hover:bg-blue-50">
              <User size={22} />
            </Link>
            <button onClick={handleLogout} className="p-2 text-gray-600 hover:text-red-600 transition-colors rounded-full hover:bg-red-50">
              <LogOut size={22} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
