import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center"
            >
                <h1 className="text-white text-5xl font-bold mb-4">🦁 Lodge Manager</h1>
                <p className="text-gray-400 text-lg mb-8">Explore our lodges across Namibia's national parks</p>
                <button
                    onClick={() => navigate('/map')}
                    className="bg-amber-500 hover:bg-amber-400 text-black font-bold px-8 py-4 rounded-xl text-lg transition-colors"
                >
                    Explore Map
                </button>
            </motion.div>
        </div>
    );
};

export default Home;