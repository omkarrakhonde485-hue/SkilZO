import React from 'react';
import { User, Globe, Moon, Bell, Shield, ChevronRight } from 'lucide-react';

const SettingsView = ({ isDark, toggleTheme }) => {
    return (
        <div className="max-w-4xl mx-auto py-8">
            <h2 className="text-3xl font-black text-gray-800 dark:text-white mb-8">Settings</h2>

            <div className="space-y-6">
                {/* Profile Section */}
                <div className="bg-white dark:bg-dark-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100 dark:border-gray-700">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-r from-primary-400 to-primary-600 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                            AS
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-800 dark:text-white">Alex Student</h3>
                            <p className="text-gray-500 dark:text-gray-400">alex.student@example.com</p>
                        </div>
                        <button className="ml-auto px-6 py-2 bg-gray-100 dark:bg-dark-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 font-semibold rounded-xl transition-colors">
                            Edit Profile
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Display Name</label>
                            <input type="text" value="Alex Student" disabled className="w-full bg-gray-50 dark:bg-dark-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-gray-800 dark:text-gray-200 outline-none cursor-not-allowed opacity-70" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Email Address</label>
                            <input type="email" value="alex.student@example.com" disabled className="w-full bg-gray-50 dark:bg-dark-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-gray-800 dark:text-gray-200 outline-none cursor-not-allowed opacity-70" />
                        </div>
                    </div>
                </div>

                {/* Preferences */}
                <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                    <div className="p-6 border-b border-gray-100 dark:border-gray-700">
                        <h3 className="text-lg font-bold text-gray-800 dark:text-white">Preferences</h3>
                    </div>
                    <div className="divide-y divide-gray-100 dark:divide-gray-700">

                        {/* Theme Toggle */}
                        <div className="p-6 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-dark-700/50 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-purple-100 dark:bg-purple-900/30 text-purple-600 rounded-xl">
                                    <Moon size={24} />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-800 dark:text-gray-200">Dark Mode</h4>
                                    <p className="text-sm text-gray-500">Toggle dark interface theme</p>
                                </div>
                            </div>
                            <button
                                onClick={toggleTheme}
                                className={`w-14 h-8 rounded-full border-2 transition-colors duration-300 relative ${isDark ? 'bg-primary-500 border-primary-500' : 'bg-gray-200 border-gray-200'}`}
                            >
                                <div className={`w-6 h-6 bg-white rounded-full absolute top-0.5 transition-transform duration-300 ${isDark ? 'translate-x-6' : 'translate-x-1'}`}></div>
                            </button>
                        </div>

                        {/* Language */}
                        <div className="p-6 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-dark-700/50 transition-colors cursor-pointer">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-xl">
                                    <Globe size={24} />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-800 dark:text-gray-200">Language</h4>
                                    <p className="text-sm text-gray-500">English (US)</p>
                                </div>
                            </div>
                            <ChevronRight className="text-gray-400" />
                        </div>

                        {/* Notifications */}
                        <div className="p-6 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-dark-700/50 transition-colors cursor-pointer">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 rounded-xl">
                                    <Bell size={24} />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-800 dark:text-gray-200">Notifications</h4>
                                    <p className="text-sm text-gray-500">Push & Email alerts</p>
                                </div>
                            </div>
                            <button className="text-sm font-semibold text-primary-500">Manage</button>
                        </div>

                        {/* Privacy */}
                        <div className="p-6 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-dark-700/50 transition-colors cursor-pointer">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-xl">
                                    <Shield size={24} />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-800 dark:text-gray-200">Privacy & Security</h4>
                                    <p className="text-sm text-gray-500">Password, 2FA, Data</p>
                                </div>
                            </div>
                            <ChevronRight className="text-gray-400" />
                        </div>

                    </div>
                </div>

                <div className="flex justify-end pt-4">
                    <button className="px-8 py-3 bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 font-bold rounded-xl hover:bg-red-200 dark:hover:bg-red-900/40 transition-colors">
                        Delete Account
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SettingsView;
