import React from 'react';
import { Bell, Moon, Sun, User } from 'lucide-react';

const Navbar = ({ toggleTheme, isDark }) => {
    return (
        <div className="h-20 bg-white/80 dark:bg-dark-800/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-8 sticky top-0 z-50 transition-colors duration-300">
            <div className="flex items-center gap-4">
                <h1 className="text-xl font-bold text-gray-800 dark:text-white">Welcome, Explorer</h1>
            </div>

            <div className="flex items-center gap-6">
                <button
                    onClick={toggleTheme}
                    className="p-2 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
                >
                    {isDark ? <Sun size={20} /> : <Moon size={20} />}
                </button>

                <button className="p-2 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors relative">
                    <Bell size={20} />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>

                <div className="flex items-center gap-3 pl-6 border-l border-gray-200 dark:border-gray-700">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold shadow-md">
                        <User size={20} />
                    </div>
                    <div className="hidden md:block text-sm">
                        <p className="font-semibold text-gray-800 dark:text-gray-200">Alex Student</p>
                        <p className="text-gray-500 dark:text-gray-400">Level 5 Learner</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
