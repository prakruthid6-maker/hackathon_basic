import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const LandingPage = () => {
    return (
        <div className="min-h-screen pt-20 bg-gradient-to-br from-pastelBlue via-white to-pastelLavender flex flex-col items-center justify-center text-center p-6">
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="max-w-4xl"
            >
                <h1 className="text-6xl font-extrabold mb-6 tracking-tight text-gray-800">
                    Your private space to <span className="text-primary">breathe</span>, <span className="text-secondary">reflect</span>, and <span className="text-primary">heal</span>.
                </h1>
                <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
                    Aura is an AI-powered student mental health guardian that helps you track your mood, detect stress patterns, and find peace.
                </p>

                <div className="flex gap-4 justify-center">
                    <Link to="/signup" className="btn-primary text-lg px-8 py-3">Start Journaling</Link>
                    <Link to="/login" className="px-8 py-3 rounded-full border border-gray-300 hover:bg-white transition-all text-gray-700">Login</Link>
                </div>
            </motion.div>

            <div className="mt-20 grid md:grid-cols-3 gap-8 max-w-6xl w-full">
                {['Mood Tracking', 'AI Suggestions', 'Privacy First'].map((feature, i) => (
                    <motion.div
                        key={i}
                        initial={{ y: 50, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ delay: i * 0.2 }}
                        className="glass p-8"
                    >
                        <h3 className="text-xl font-bold mb-2">{feature}</h3>
                        <p className="text-gray-600">Advanced features designed to help you maintain mental well-being securely.</p>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default LandingPage;
