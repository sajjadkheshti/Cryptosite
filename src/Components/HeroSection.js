import React, { useContext, useEffect } from 'react';
import { LanguageContext } from '../Context/LanguageContext';
import AOS from 'aos';
import 'aos/dist/aos.css';
import heroImage from '../assets/hero-crypto.webp'; // یا mining.svg

const HeroSection = () => {
    const { t } = useContext(LanguageContext);

    useEffect(() => {
        AOS.init({ duration: 1000, once: true });
    }, []);

    return (
        <section
            className="py-28 px-6 md:px-12 bg-gradient-to-r from-indigo-600 to-purple-700 text-white text-center rounded-lg mx-4 md:mx-16 my-8 shadow-2xl dark:shadow-indigo-900"
            data-aos="fade-up"
        >
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 drop-shadow-lg">
                {t('به کریپتو و گیمینگ نیوز خوش آمدید', 'Welcome to Crypto & Gaming News')}
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto mb-10 drop-shadow-md">
                {t(
                    'با ما همراه باشید برای جدیدترین خبرها در دنیای کریپتو و بازی',
                    'Stay up to date with the latest news in crypto and gaming!'
                )}
            </p>
            <div
                className="flex justify-center mt-10"
                data-aos="zoom-in"
                data-aos-delay="300"
            >
                <img
                    src={heroImage}
                    alt="Crypto Gaming Illustration"
                    className="w-64 md:w-80 drop-shadow-2xl hover:scale-105 transition-transform duration-300"
                />
            </div>
        </section>
    );
};

export default HeroSection;
