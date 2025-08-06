import React, { useContext } from 'react';
import { LanguageContext } from '../Context/LanguageContext';
import pic from "../assets/Contact.svg"

const ContactSection = () => {
    const { t, lang } = useContext(LanguageContext);

    return (
        <section className="py-20 px-6 bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-white transition-colors duration-300">
            <div
                className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-10 bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-10"
                data-aos="fade-up"
                dir="ltr"
            >
                {/* SVG Section */}
                <div className="w-full md:w-1/2" data-aos="zoom-in">
                    <img alt="img" src={pic} className="w-full h-auto" />
                </div>

                {/* Form Section */}
                <div className="w-full md:w-1/2">
                    <h2
                        className="text-3xl font-bold mb-8 text-center md:text-left"
                        dir={lang === 'fa' ? 'rtl' : 'ltr'}
                    >
                        {t('تماس با ما', 'Contact Us')}
                    </h2>

                    <form className="space-y-5">
                        <input
                            type="text"
                            placeholder={t('نام شما', 'Your Name')}
                            className="w-full p-4 rounded-xl bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            dir={lang === 'fa' ? 'rtl' : 'ltr'}
                        />
                        <input
                            type="email"
                            placeholder={t('ایمیل شما', 'Your Email')}
                            className="w-full p-4 rounded-xl bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            dir={lang === 'fa' ? 'rtl' : 'ltr'}
                        />
                        <textarea
                            rows="5"
                            placeholder={t('پیام شما', 'Your Message')}
                            className="w-full p-4 rounded-xl bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            dir={lang === 'fa' ? 'rtl' : 'ltr'}
                        ></textarea>
                        <div className="text-center md:text-left">
                            <button
                                type="submit"
                                className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition"
                            >
                                {t('ارسال', 'Send')}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
