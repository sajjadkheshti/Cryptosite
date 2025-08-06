import React, { useContext, useEffect } from 'react';
import { ThemeContext } from '../Context/ThemeContext';
import { LanguageContext } from '../Context/LanguageContext';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Header = () => {
    const { darkMode, setDarkMode } = useContext(ThemeContext);
    const { lang, setLang } = useContext(LanguageContext);

    useEffect(() => {
        AOS.init({ duration: 700, once: true });
    }, []);

    const buttonBaseClasses =
        'px-5 py-2 rounded-lg font-semibold transition-all duration-300 ease-in-out shadow-md transform hover:scale-105 focus:outline-none';

    return (
        <header
            data-aos="fade-down"
            className="w-full bg-white dark:bg-gray-900 shadow-2xl shadow-indigo-500/20 sticky top-0 z-50"
            style={{ boxShadow: '0 8px 20px rgba(99, 102, 241, 0.4)' , direction: 'ltr' }}
        >
            <div
                className="max-w-7xl mx-auto px-8 flex flex-row justify-between items-center h-16 select-none"
            >
                <div
                    className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400 drop-shadow-md"
                >
                    CryptoNews
                </div>

                <div className="flex items-center space-x-3" style={{ direction: 'ltr' }}>
                    <button
                        className={`${buttonBaseClasses} ${
                            lang === 'fa'
                                ? 'bg-indigo-600 text-white shadow-indigo-600/60'
                                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                        }`}
                        onClick={() => setLang('fa')}
                        aria-label="Switch to Persian"
                        title="فارسی"
                        style={{ direction: 'rtl' }}
                    >
                        FA
                    </button>
                    <button
                        className={`${buttonBaseClasses} ${
                            lang === 'en'
                                ? 'bg-indigo-600 text-white shadow-indigo-600/60'
                                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                        }`}
                        onClick={() => setLang('en')}
                        aria-label="Switch to English"
                        title="English"
                        style={{ direction: 'ltr' }}
                    >
                        EN
                    </button>
                    <button
                        className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg shadow-lg hover:brightness-110 transition-all duration-300"
                        onClick={() => setDarkMode(!darkMode)}
                        aria-label="Toggle Dark Mode"
                        title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                    >
                        {darkMode ? '☀️' : '🌙'}
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
