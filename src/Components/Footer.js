import React, { useContext, useEffect } from 'react';
import { LanguageContext } from '../Context/LanguageContext';
import AOS from 'aos';
import 'aos/dist/aos.css';

import pho from "../assets/icons8-phone-50.png";
import ema from "../assets/icons8-mail-50.png";
import pin from "../assets/icons8-pinterest-50.png";
import ins from "../assets/icons8-instagram-50.png";
import wah from "../assets/icons8-whatsapp-50.png";

const Footer = () => {
    const { t } = useContext(LanguageContext);

    useEffect(() => {
        AOS.init({ duration: 800 });
    }, []);

    return (
        <footer className="bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 py-10 mt-20">
            <div
                className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-start"
                dir="ltr" // ⬅️ چیدمان همیشه از چپ به راست می‌مونه
                data-aos="fade-up"
            >
                {/* Branding */}
                <div data-aos="fade-up">
                    <h2 className="text-xl font-bold mb-2">
                        {t('کریپتو و گیمینگ نیوز', 'Crypto & Gaming News')}
                    </h2>
                    <p className="text-sm">
                        {t('© تمامی حقوق محفوظ است.', '© All rights reserved.')}
                    </p>
                </div>

                {/* Contact Info */}
                <div className="space-y-2" data-aos="fade-up" data-aos-delay="100">
                    <h3 className="text-lg font-semibold">{t('ارتباط با ما', 'Contact Us')}</h3>
                    <p className="flex items-center justify-center md:justify-start gap-2">
                        <img src={pho} alt="phone" className="w-6 h-6" />
                        <span dir="ltr">+98 912 000 0000</span>
                    </p>
                    <p className="flex items-center justify-center md:justify-start gap-2">
                        <img src={ema} alt="email" className="w-6 h-6" />
                        <span>info@cryptogaming.ir</span>
                    </p>
                </div>

                {/* Social Links */}
                <div className="flex justify-center md:justify-end items-center gap-6" data-aos="fade-up" data-aos-delay="200">
                    <a href="/" aria-disabled="true" aria-label="Pinterest" className="hover:opacity-70 transition">
                        <img src={pin} alt="Pinterest" className="w-20 h-20" />
                    </a>
                    <a href="/" aria-disabled="true" aria-label="Instagram" className="hover:opacity-70 transition">
                        <img src={ins} alt="Instagram" className="w-20 h-20" />
                    </a>
                    <a href="/" aria-disabled="true" aria-label="WhatsApp" className="hover:opacity-70 transition">
                        <img src={wah} alt="WhatsApp" className="w-20 h-20" />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
