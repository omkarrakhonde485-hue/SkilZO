import React from 'react';
import { Home, Gamepad2, BookOpen, Settings, LogOut } from 'lucide-react';

const Sidebar = ({ currentView, setCurrentView }) => {
    const menuItems = [
        { id: 'home', icon: Home, label: 'Dashboard' },
        { id: 'game', icon: Gamepad2, label: 'Game Mode' },
        { id: 'quiz', icon: BookOpen, label: 'Quiz Mode' },
        { id: 'settings', icon: Settings, label: 'Settings' },
    ];

    return (
        <div className="w-64 h-screen bg-white dark:bg-dark-800 border-r border-gray-200 dark:border-gray-700 flex flex-col transition-colors duration-300">
            <div className="p-6">
                <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-primary-600">
                    SkilZO
                </h2>
            </div>

            <nav className="flex-1 px-4 space-y-2 mt-4">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = currentView === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => setCurrentView(item.id)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive
                                ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-600'
                                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-dark-700 hover:text-gray-900 dark:hover:text-gray-200'
                                }`}
                        >
                            <Icon size={20} className={isActive ? 'text-primary-500' : ''} />
                            <span className="font-medium">{item.label}</span>
                        </button>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                <button className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-colors">
                    <LogOut size={20} />
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
