import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Rocket, Sparkles } from 'lucide-react';

const IntroPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-dark-900 flex flex-col items-center justify-center relative overflow-hidden">
            {/* Background glowing orbs */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-600/30 rounded-full blur-3xl animate-float"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-900/40 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>

            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="z-10 flex flex-col items-center text-center p-8 glass-card"
            >
                <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                    className="mb-6"
                >
                    <Rocket size={80} className="text-primary-500" />
                </motion.div>

                <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600 tracking-tighter mb-4">
                    SkilZO
                </h1>

                <div className="flex items-center gap-2 mb-12">
                    <Sparkles className="text-primary-400" />
                    <p className="text-xl md:text-2xl text-gray-300 font-light tracking-wide">
                        Gamified AI Learning Portal
                    </p>
                    <Sparkles className="text-primary-400" />
                </div>

                <button
                    onClick={() => navigate('/login')}
                    className="btn-primary text-xl px-10 py-4 flex items-center gap-3 ring-4 ring-primary-500/30 hover:ring-primary-500/50"
                >
                    Start Learning <Rocket size={24} />
                </button>
            </motion.div>
        </div>
    );
};

export default IntroPage;
