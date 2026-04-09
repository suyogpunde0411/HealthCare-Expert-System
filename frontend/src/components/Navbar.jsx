import { Link } from 'react-router-dom';
import { Activity } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Activity className="h-8 w-8 text-primary" />
            <span className="font-bold text-xl text-textPrimary">HealthAI</span>
          </Link>
          
          <div className="hidden md:flex space-x-8">
            <Link to="/" className="text-textSecondary hover:text-primary transition-colors">Home</Link>
            <Link to="/diagnose" className="text-textSecondary hover:text-primary transition-colors">Diagnosis</Link>
            <Link to="/" className="text-textSecondary hover:text-primary transition-colors">About</Link>
          </div>

          <div className="flex items-center">
            <Link 
              to="/diagnose" 
              className="bg-primary text-white px-5 py-2.5 rounded-full font-medium hover:bg-blue-700 hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5"
            >
              Start Diagnosis
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
