import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './Context/ThemeContext';
import { LanguageProvider } from './Context/LanguageContext';
import Home from './Pages/Home';
import NewsDetail from './Pages/NewsDetail';
import Header from './Components/Header';
import Footer from './Components/Footer';

import AOS from 'aos';
import 'aos/dist/aos.css';

function App() {
    useEffect(() => {
        AOS.init({
            duration: 800,
            once: true,
        });
    }, []);

    return (
        <Router>
            <ThemeProvider>
                <LanguageProvider>
                    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900 text-black dark:text-white">
                        <Header />
                        <main className="flex-grow">
                            <Routes>
                                <Route path="/" element={<Home />} />
                                <Route path="/news/:id" element={<NewsDetail />} />
                            </Routes>
                        </main>
                        <Footer />
                    </div>
                </LanguageProvider>
            </ThemeProvider>
        </Router>
    );
}

export default App;
