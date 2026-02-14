import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navbar = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/');
    };

    return (
        <motion.nav
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="fixed top-0 w-full z-50 glass px-6 py-4 flex justify-between items-center"
        >
            <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Aura
            </Link>
            <div className="flex gap-6 items-center">
                {!token ? (
                    <>
                        <Link to="/login" className="text-gray-600 hover:text-primary transition-colors">Login</Link>
                        <Link to="/signup" className="btn-primary">Get Started</Link>
                    </>
                ) : (
                    <>
                        <Link to="/dashboard" className="text-gray-600 hover:text-primary transition-colors">Journal</Link>
                        <Link to="/help" className="text-gray-600 hover:text-primary transition-colors">Help</Link>
                        <Link to="/settings" className="text-gray-600 hover:text-primary transition-colors">Settings</Link>
                        <button onClick={handleLogout} className="text-red-400 hover:text-red-600 transition-colors">Logout</button>
                    </>
                )}
            </div>
        </motion.nav>
    );
};

export default Navbar;
