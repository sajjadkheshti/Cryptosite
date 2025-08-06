import React, { useContext, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { LanguageContext } from "../Context/LanguageContext";
import { newsData } from "../data/newsData";
import AOS from "aos";
import "aos/dist/aos.css";

const NewsDetail = () => {
    const { id } = useParams();
    const { lang, t } = useContext(LanguageContext);

    useEffect(() => {
        AOS.init({ duration: 800, once: true });
    }, []);

    const newsList = newsData[lang] || newsData.en;
    const newsItem = newsList.find((item) => item.id === id);

    if (!newsItem) {
        return (
            <div className="p-10 text-center text-red-500">
                {t("خبر مورد نظر پیدا نشد.", "News not found.")}
            </div>
        );
    }

    return (
        <section className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 text-black dark:text-white px-4">
            <div
                className={`w-full max-w-3xl bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6 ${
                    lang === "fa" ? "text-right" : "text-left"
                }`}
            >
                {newsItem.image && (
                    <img
                        src={newsItem.image}
                        alt={newsItem.title}
                        className="w-full h-64 object-cover rounded-lg mb-6"
                    />
                )}

                <h1 className="text-3xl font-bold mb-4" data-aos="fade-up">
                    {newsItem.title}
                </h1>

                <div
                    className="text-sm text-gray-500 dark:text-gray-400 mb-4 flex flex-wrap gap-4"
                    data-aos="fade-up"
                    data-aos-delay="100"
                >
                    <span>{t("تاریخ:", "Date:")} {newsItem.date}</span>
                    <span>{t("نویسنده:", "Author:")} {newsItem.author}</span>
                </div>

                <div
                    className="mb-4 flex flex-wrap gap-2"
                    data-aos="fade-up"
                    data-aos-delay="200"
                >
                    {newsItem.tags && newsItem.tags.map((tag, index) => (
                        <span
                            key={index}
                            className="px-3 py-1 bg-blue-100 dark:bg-blue-800 text-blue-700 dark:text-white rounded-full text-xs"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                <p
                    className="text-lg leading-relaxed mb-6"
                    data-aos="fade-up"
                    data-aos-delay="300"
                >
                    {newsItem.content}
                </p>

                <div className="text-center mt-8" data-aos="fade-up" data-aos-delay="400">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-indigo-500 hover:to-blue-600 text-white rounded-full shadow-lg transition-transform duration-300 hover:scale-105"
                    >
                        {lang === "fa" ? (
                            <>

                                {t("بازگشت به صفحه اصلی", "Back to Home")}
                            </>
                        ) : (
                            <>

                                {t("بازگشت به صفحه اصلی", "Back to Home")}
                            </>
                        )}
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default NewsDetail;
